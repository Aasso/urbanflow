'use client';

import { useApp } from "@/lib/AppContext";
import { AirQualityCard } from "@/components/AirQualityCard";
import { RecommendationCard } from "@/components/RecommendationCard";
import { constructGeminiPrompt } from "@/lib/gemini";
import { useEffect } from "react";
import clsx from "clsx";

export default function CommutePage() {
    const { simulation, refreshSimulation, geminiInsight, isLoadingInsight, getInsight } = useApp();
    const { airQuality, commute } = simulation;

    useEffect(() => {
        // Auto-generate insight on mount if empty
        if (!geminiInsight && !isLoadingInsight) {
            getInsight(constructGeminiPrompt(simulation));
        }
    }, []); // Run once on mount

    return (
        <div className="p-6 space-y-8 pb-32">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Commute</h1>
                    <p className="text-zinc-500">Live urban scan</p>
                </div>
                <button
                    onClick={refreshSimulation}
                    className="text-xs bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full font-medium active:scale-95 transition-transform"
                >
                    Simulate Now
                </button>
            </header>

            <section className="col-span-1">
                <AirQualityCard
                    aqi={airQuality.aqi}
                    status={airQuality.status}
                    details={airQuality.details}
                />
            </section>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Transport Options</h2>

                <div className="grid grid-cols-2 gap-4">
                    {/* Metro Card */}
                    <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <div className="text-sm text-zinc-500">Metro</div>
                        <div className={clsx("text-2xl font-bold mt-1", commute.metroStatus === "Delayed" ? "text-red-500" : "text-green-500")}>
                            {commute.metroNextArrival} <span className="text-sm font-normal text-zinc-400">min</span>
                        </div>
                        <div className="text-xs mt-1 text-zinc-400">{commute.metroStatus}</div>
                    </div>

                    {/* Taxi Card */}
                    <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <div className="text-sm text-zinc-500">Taxi</div>
                        <div className="text-2xl font-bold mt-1 text-yellow-600">
                            {commute.taxiEstimatedArrival} <span className="text-sm font-normal text-zinc-400">min</span>
                        </div>
                        <div className="text-xs mt-1 text-zinc-400">
                            Surge x{commute.taxiPriceMultiplier.toFixed(1)}
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-lg font-semibold mb-4">Gemini Analysis</h2>
                {isLoadingInsight ? (
                    <div className="animate-pulse h-24 bg-zinc-100 dark:bg-zinc-800 rounded-2xl"></div>
                ) : (
                    <RecommendationCard
                        type="commute"
                        title="Smart Recommendation"
                        description={geminiInsight || "Thinking..."}
                        insight={geminiInsight || ""}
                        action="Start Route"
                    />
                )}
            </section>
        </div>
    );
}
