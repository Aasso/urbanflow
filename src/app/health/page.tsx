'use client';

import { useApp } from "@/lib/AppContext";
import { HydrationTracker } from "@/components/HydrationTracker";
import { RecommendationCard } from "@/components/RecommendationCard";
import { constructGeminiPrompt } from "@/lib/gemini";
import { useEffect, useState } from "react";
import { Activity, Footprints, Clock } from "lucide-react";

export default function HealthPage() {
    const { simulation, geminiInsight, getInsight } = useApp();
    const { userContext } = simulation;
    const [insight, setInsight] = useState<string | null>(null);

    useEffect(() => {
        // We want a health-specific insight here, or reuse the general one?
        // Let's ask Gemini specifically about health if we haven't or if the general one is commute focused.
        // For simplicity, we'll re-run a specific prompter if needed, or just append "Focus on health"
        // But currently `getInsight` overwrites the global state intended for the "active" context.
        // Let's stick to the global flow: The "Brain" analyzes everything.
        // But if we want specific health advice, we might need a separate call or specific prompt.
        // Let's use the global one for consistency of the "Assistant" persona.
        if (!geminiInsight) {
            getInsight(constructGeminiPrompt(simulation));
        }
    }, []);

    return (
        <div className="p-6 space-y-8 pb-32">
            <header>
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Health</h1>
                <p className="text-zinc-500">Body & Mind Balance</p>
            </header>

            <section className="grid grid-cols-2 gap-4">
                <HydrationTracker level={userContext.hydrationLevel} />

                <div className="flex flex-col gap-4">
                    <div className="flex-1 bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800 rounded-3xl p-4 flex flex-col justify-center items-center">
                        <Footprints className="w-6 h-6 text-orange-500 mb-2" />
                        <div className="text-2xl font-bold">{userContext.stepsToday}</div>
                        <div className="text-xs text-zinc-500">Steps</div>
                    </div>
                    <div className="flex-1 bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-800 rounded-3xl p-4 flex flex-col justify-center items-center">
                        <Clock className="w-6 h-6 text-purple-500 mb-2" />
                        <div className="text-2xl font-bold">{userContext.lastActivity}m</div>
                        <div className="text-xs text-zinc-500">Since Move</div>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-lg font-semibold mb-4">Wellbeing Coach</h2>
                <RecommendationCard
                    type="health"
                    title="Activity Analysis"
                    description={userContext.lastActivity > 60 ? "You've been sitting for a while." : "You're doing great keeping active!"}
                    insight={geminiInsight || "Analyzing your biometrics..."}
                    action={userContext.lastActivity > 60 ? "Start 2min Stretch" : undefined}
                />
            </section>
        </div>
    );
}
