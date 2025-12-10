import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
// Note: In a real production app, ensure API_KEY is defined.
// If not defined, we will handle the error gracefully in the component.
const ai = new GoogleGenAI({ apiKey });

export const getAITrendForecast = async (): Promise<string> => {
  if (!apiKey) return "AI Styling requires an API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Briefly describe 3 hottest avant-garde nail art trends for the upcoming season in an editorial fashion magazine style. Focus on colors, textures, and vibes. Keep it under 100 words.",
    });
    return response.text || "Unable to fetch trends.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our trend forecast is currently offline. Check back later!";
  }
};

export const askPersonalStylist = async (query: string): Promise<string> => {
  if (!apiKey) return "Please configure your API Key to consult the AI Stylist.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a high-end nail artist and stylist for a luxury beauty magazine. 
      The user asks: "${query}". 
      Provide a sophisticated, creative, and specific recommendation. 
      Keep the tone empowering, trendy, and editorial. Max 80 words.`,
    });
    return response.text || "I'm contemplating the perfect look for you...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The stylist is currently with another client. Please try again.";
  }
};