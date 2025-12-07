"use client";
import { Mic, MicOff } from "lucide-react";
import { useState, useEffect } from "react";
import clsx from "clsx";

export function VoiceAssistant() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");

    const toggleListen = () => {
        setIsListening(!isListening);
        if (!isListening) {
            // Mock listening start
            setTranscript("Listening...");
            setTimeout(() => {
                setTranscript("Simulated: 'Check my commute'");
                setTimeout(() => {
                    setIsListening(false);
                    setTranscript("");
                    // In a real app, we would trigger an action here
                    alert("Voice Command: Check my commute (Simulated)");
                }, 1000);
            }, 1500);
        } else {
            setTranscript("");
        }
    };

    return (
        <div className="absolute bottom-20 right-4 z-50">
            <div
                className={clsx(
                    "bg-blue-600 dark:bg-blue-500 text-white p-4 rounded-full shadow-lg cursor-pointer transition-all hover:scale-105 active:scale-95 flex items-center justify-center",
                    isListening ? "animate-pulse ring-4 ring-blue-300 dark:ring-blue-900" : ""
                )}
                onClick={toggleListen}
                role="button"
                aria-label="Activate Voice Assistant"
            >
                {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </div>

            {isListening && (
                <div className="absolute bottom-16 right-0 bg-white dark:bg-zinc-800 p-3 rounded-xl shadow-xl w-48 mb-2 border border-blue-100 dark:border-blue-900">
                    <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{transcript}</p>
                </div>
            )}
        </div>
    );
}
