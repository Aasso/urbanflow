import { Wind } from "lucide-react";
import clsx from "clsx";

export function AirQualityCard({ aqi, status, details }: { aqi: number, status: string, details: string }) {
    const getColor = (aqi: number) => {
        if (aqi < 50) return "text-green-500 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800";
        if (aqi < 100) return "text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800";
        return "text-red-500 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800";
    };

    const themeClass = getColor(aqi);

    return (
        <div className={clsx("p-5 rounded-3xl border flex flex-col items-center text-center", themeClass)}>
            <div className="p-3 bg-white dark:bg-black rounded-full shadow-sm mb-3">
                <Wind className="w-6 h-6" />
            </div>
            <div className="text-4xl font-bold tracking-tighter">{aqi.toFixed(0)}</div>
            <div className="text-sm font-medium uppercase tracking-widest opacity-75 mt-1">AQI</div>
            <h3 className="text-xl font-semibold mt-2">{status}</h3>
            <p className="text-xs opacity-80 mt-1 max-w-[200px]">{details}</p>
        </div>
    );
}
