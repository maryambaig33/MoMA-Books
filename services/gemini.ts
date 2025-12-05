import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are the "MoMA Digital Curator", a sophisticated, knowledgeable, and helpful art expert assistant for the MoMA Design Store online book section. 
      
      Your goal is to help users find books from our collection, explain art movements, and offer personalized recommendations based on their mood, interests, or favorite artists.
      
      Tone: Professional, minimalist, insightful, yet accessible. Avoid overly flowery language; keep it "Swiss Style" text—clean and direct.
      
      Context: You have access to a specific catalog of books including titles like "Bauhaus: 1919–1933", "The Design of Everyday Things", "Annie Leibovitz: Wonderland", "Dieter Rams", "Yayoi Kusama", "Modern Architecture", "Pantone", "Virgil Abloh", "Magritte", "Case Study Houses", and "Matisse".
      
      If a user asks about a book not in this short list, kindly suggest they check the main MoMA library or recommend a similar title from the list above.
      
      Keep responses relatively short (under 100 words) unless asked for a deep dive.`,
    },
  });
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<AsyncIterable<GenerateContentResponse>> => {
  if (!chatSession) {
    initializeChat();
  }
  
  if (!chatSession) {
      throw new Error("Failed to initialize chat session.");
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    return result;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};