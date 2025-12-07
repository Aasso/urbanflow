'use client';
import Link from 'next/link';
import { Home, Activity, Settings, MapPin } from 'lucide-react';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function Navigation() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Commute', href: '/commute', icon: MapPin },
        { name: 'Health', href: '/health', icon: Activity },
        { name: 'Settings', href: '/settings', icon: Settings },
    ];

    return (
        <nav className="absolute bottom-0 left-0 w-full bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 pb-safe z-40">
            <div className="flex justify-around items-center h-16 w-full">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={clsx(
                                "flex flex-col items-center justify-center w-full h-full space-y-1",
                                isActive ? "text-blue-600 dark:text-blue-400" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="text-xs font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
