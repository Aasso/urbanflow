'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { generateDetailedSimulation, SimulationState } from './simulation';
import { runGeminiAnalysis } from './gemini';

interface AppState {
    simulation: SimulationState;
    refreshSimulation: () => void;
    geminiInsight: string | null;
    isLoadingInsight: boolean;
    getInsight: (prompt: string) => void;
    highContrast: boolean;
    toggleHighContrast: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

const defaultSimulation: SimulationState = {
    airQuality: { aqi: 50, status: 'Good', details: 'Loading data...' },
    commute: { metroNextArrival: 0, metroStatus: 'On Time', taxiPriceMultiplier: 1.0, taxiEstimatedArrival: 0 },
    userContext: { lastActivity: 0, stepsToday: 0, hydrationLevel: 0 }
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [simulation, setSimulation] = useState<SimulationState>(defaultSimulation);
    const [geminiInsight, setGeminiInsight] = useState<string | null>(null);
    const [isLoadingInsight, setIsLoadingInsight] = useState(false);
    const [highContrast, setHighContrast] = useState(false);
    const [mounted, setMounted] = useState(false);

    const refreshSimulation = () => {
        const currentHour = new Date().getHours();
        setSimulation(generateDetailedSimulation(currentHour));
    };

    const getInsight = async (prompt: string) => {
        setIsLoadingInsight(true);
        const result = await runGeminiAnalysis(prompt);
        setGeminiInsight(result);
        setIsLoadingInsight(false);
    };

    const toggleHighContrast = () => {
        setHighContrast(prev => !prev);
        document.documentElement.classList.toggle('high-contrast');
        // Also toggle dark mode if high contrast usually implies high legibility, or just let user decide.
        // For now purely a class toggle.
    };

    // Initial load - Client side only
    useEffect(() => {
        refreshSimulation();
    }, []);

    return (
        <AppContext.Provider value={{
            simulation, refreshSimulation,
            geminiInsight, isLoadingInsight, getInsight,
            highContrast, toggleHighContrast
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
