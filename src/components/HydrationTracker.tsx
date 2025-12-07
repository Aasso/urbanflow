"use client";
import clsx from "clsx";
import { GlassWater } from "lucide-react";

export function HydrationTracker({ level }: { level: number }) {
    // Level is 0-100%
    const heightStyle = { height: `${level}%` };

    return (
        <div className="flex flex-col items-center p-4 bg-white dark:bg-black rounded-3xl border border-blue-100 dark:border-blue-900">
            <div className="relative w-24 h-36 bg-blue-50 dark:bg-zinc-800 rounded-3xl overflow-hidden border-2 border-white dark:border-zinc-700 shadow-inner">
                <div
                    className="absolute bottom-0 left-0 right-0 bg-blue-500 transition-all duration-1000 ease-in-out opacity-80"
                    style={heightStyle}
                >
                    <div className="absolute top-0 left-0 right-0 h-2 bg-blue-400 opacity-50 animate-pulse"></div>
                    {/* Bubbles could go here */}
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <GlassWater className="w-8 h-8 text-blue-900/20 dark:text-white/20" />
                </div>
            </div>
            <div className="mt-4 font-bold text-2xl">{level}%</div>
            <div className="text-sm text-zinc-500">Hydration</div>
        </div>
    );
}
