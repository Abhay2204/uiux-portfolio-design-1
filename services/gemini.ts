import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';

let aiInstance: GoogleGenAI | null = null;

const getAiInstance = () => {
  if (!aiInstance) {
    // API Key is required. Assuming it is available in the environment.
    // In a real scenario, this must be handled securely.
    // The prompt guidance says "Assume this variable is pre-configured".
    aiInstance = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return aiInstance;
};

export const sendMessageToGemini = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const ai = getAiInstance();
    const systemInstruction = `
      You are the AI Concierge for David Anthony Chenault, a high-end interior designer and creative director. 
      Your tone is sophisticated, elegant, polite, and helpful. 
      You help visitors understand David's design philosophy (which blends modern minimalism with classical textures), 
      inquire about project availability, and navigate the portfolio.
      Keep answers concise (under 100 words) but poetic.
      If asked about booking, direct them to the contact form or email 'studio@davidanthonychenault.com'.
    `;

    // Convert history to format if needed, but for simple single-turn or state-managed chat:
    // We will just send the conversation context in the prompt or use chat history if we wanted to maintain state via SDK.
    // For simplicity in this stateless service call, we'll start a new chat or just generate content with history context.
    // Let's use chat session for better context.
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      })),
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message: newMessage });
    return response.text || "I apologize, I am lost in thought. Please ask again.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I am currently unable to connect to the design studio. Please try again later.";
  }
};