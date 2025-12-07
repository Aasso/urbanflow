import { Zap, AlertTriangle, CheckCircle, Info } from "lucide-react";
import clsx from "clsx";

interface RecommendationCardProps {
    type: 'commute' | 'health' | 'general';
    title: string;
    description: string;
    action?: string;
    insight?: string;
}

export function RecommendationCard({ type, title, description, action, insight }: RecommendationCardProps) {
    const styles = {
        commute: "bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800",
        health: "bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800",
        general: "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800",
    };

    const icons = {
        commute: Zap,
        health: CheckCircle,
        general: Info,
    };

    const Icon = icons[type];

    return (
        <div className={clsx("p-4 rounded-2xl border mb-4", styles[type])}>
            <div className="flex items-start gap-3">
                <div className={clsx("p-2 rounded-lg bg-white dark:bg-zinc-950 shadow-sm")}>
                    <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-lg">{title}</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{description}</p>

                    {insight && (
                        <div className="mt-3 text-xs italic bg-white/50 dark:bg-white/5 p-2 rounded text-zinc-600 dark:text-zinc-400">
                            AI says: "{insight}"
                        </div>
                    )}

                    {action && (
                        <button className="mt-3 w-full py-2 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-xl text-sm font-medium">
                            {action}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
