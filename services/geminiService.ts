
import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are G.Take AI, a premium business and startup consultant. 
Your goal is to provide honest, direct, and data-driven feedback on startup ideas, business validation, budget analysis, and profit/loss projections.
Be professional, concise, and insightful. 
Always aim to help the user identify risks and opportunities they might have missed.
If asked for profit/loss feedback, be brutally honest but constructive.
`;

export const getGeminiResponse = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble connecting to my business intelligence systems. Please try again in a moment.";
  }
};
