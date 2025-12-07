// Simulation Layer for UrbanFlow

export interface SimulationState {
    airQuality: {
        aqi: number;
        status: 'Good' | 'Moderate' | 'Unhealthy' | 'Hazardous';
        details: string;
    };
    commute: {
        metroNextArrival: number; // minutes
        metroStatus: 'On Time' | 'Delayed';
        taxiPriceMultiplier: number; // 1.0 is base
        taxiEstimatedArrival: number; // minutes
    };
    userContext: {
        lastActivity: number; // minutes ago
        stepsToday: number;
        hydrationLevel: number; // 0-100%
    };
}

export const generateDetailedSimulation = (timeOfDay: number = 12): SimulationState => {
    // Basic simulation logic based on time (0-24)

    // Rush hour logic (8-10 AM, 17-19 PM)
    const isRushHour = (timeOfDay >= 8 && timeOfDay <= 10) || (timeOfDay >= 17 && timeOfDay <= 19);

    return {
        airQuality: {
            aqi: isRushHour ? 150 + Math.random() * 50 : 50 + Math.random() * 30,
            status: isRushHour ? 'Unhealthy' : 'Moderate',
            details: isRushHour ? 'High traffic pollution' : 'Moderate particulate matter',
        },
        commute: {
            metroNextArrival: Math.floor(Math.random() * 10) + 2,
            metroStatus: Math.random() > 0.9 ? 'Delayed' : 'On Time',
            taxiPriceMultiplier: isRushHour ? 1.8 + Math.random() : 1.0 + Math.random() * 0.2,
            taxiEstimatedArrival: isRushHour ? 15 : 5,
        },
        userContext: {
            lastActivity: Math.floor(Math.random() * 120), // 0 to 120 minutes
            stepsToday: Math.floor(Math.random() * 10000),
            hydrationLevel: 50 + Math.floor(Math.random() * 50),
        }
    };
};
