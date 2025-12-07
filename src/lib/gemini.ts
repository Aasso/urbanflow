import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "PLACEHOLDER_KEY";

const genAI = new GoogleGenerativeAI(API_KEY);

export const model = genAI.getGenerativeModel({
    model: "gemini-1.5-pro", // Using 1.5 Pro until 3 is publicly usable via this specific SDK call or we act under the assumption we have access.
});


export function constructGeminiPrompt(simulation: any) {
    return `
    Act as a highly intelligent urban wellbeing assistant named "UrbanFlow".
    Your goal is to synthesize the following real-time data and provide a concise, actionable 1-sentence recommendation.
    
    Current Environment:
    - Air Quality: ${simulation.airQuality.status} (AQI: ${simulation.airQuality.aqi.toFixed(0)}) - ${simulation.airQuality.details}
    - Metro Status: Next train in ${simulation.commute.metroNextArrival} mins (${simulation.commute.metroStatus})
    - Taxi: Price Surge ${simulation.commute.taxiPriceMultiplier.toFixed(1)}x (ETA ${simulation.commute.taxiEstimatedArrival} mins)
    
    User Context:
    - Last Activity: ${simulation.userContext.lastActivity} mins ago (Sedentary check)
    - Hydration: ${simulation.userContext.hydrationLevel}%
    
    Instructions:
    1. Analyze the tradeoffs. If air is bad, prefer metro/taxi over walking unless short.
    2. If taxi is surging but metro is delayed, suggest waiting or alternative.
    3. If user has been sedentary > 60 mins, MUST include a micro-habit suggestion (stretch/walk).
    4. Output ONLY the insight text, no JSON. Keep it friendly but urgent if needed.
  `;
}

export async function runGeminiAnalysis(prompt: string) {
    try {
        if (API_KEY === "PLACEHOLDER_KEY") {
            console.warn("Gemini API Key is missing. Returning mock response.");
            // Simple mock logic for fallback
            if (prompt.includes("Unhealthy")) return "Air quality is poor. Take the metro in 5 mins to avoid exposure.";
            return "It's a great day! Walk to your next destination but grab water first.";
        }
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Unable to connect to UrbanFlow Brain. Please check connection.";
    }
}
