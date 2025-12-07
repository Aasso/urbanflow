'use client';
import { ToggleLeft, ToggleRight, Sun, Moon, Eye } from "lucide-react";
import { useState } from "react";

import { useApp } from "@/lib/AppContext";

export default function SettingsPage() {
    const { highContrast, toggleHighContrast } = useApp();
    const [darkMode, setDarkMode] = useState(false); // Local for now

    return (
        <div className="p-6 space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Settings</h1>
                <p className="text-zinc-500">Preferences & Accessibility</p>
            </header>

            <section className="space-y-4">
                <h2 className="text-lg font-semibold">Appearance</h2>

                <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <Sun className="w-5 h-5" />
                        <span>Dark Mode</span>
                    </div>
                    <button onClick={() => setDarkMode(!darkMode)} className="text-blue-600">
                        {darkMode ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-zinc-400" />}
                    </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl">
                    <div className="flex items-center gap-3">
                        <Eye className="w-5 h-5" />
                        <span>High Contrast</span>
                    </div>
                    <button onClick={toggleHighContrast} className="text-blue-600">
                        {highContrast ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-zinc-400" />}
                    </button>
                </div>
            </section>

            <section className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-800">
                <h3 className="font-semibold text-blue-900 dark:text-blue-200">Accessibility Statement</h3>
                <p className="text-sm text-blue-800 dark:text-blue-300 mt-2">
                    UrbanFlow is designed with inclusive principles. We support screen readers and voice navigation natively.
                </p>
            </section>
        </div>
    );
}
