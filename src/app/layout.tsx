import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { AppProvider } from "@/lib/AppContext";
import { VoiceAssistant } from "@/components/VoiceAssistant";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UrbanFlow",
  description: "AI-powered urban wellbeing assistant",
};

/* eslint-disable @next/next/no-page-custom-font */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${inter.className} bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white min-h-screen flex justify-center items-start sm:items-center p-0 sm:p-4`}>
        <AppProvider>
          <main className="w-full max-w-md h-[100dvh] sm:h-[850px] bg-white dark:bg-black shadow-2xl sm:rounded-[3rem] overflow-hidden relative flex flex-col">
            <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
              {children}
            </div>
            <VoiceAssistant />
            <Navigation />
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
