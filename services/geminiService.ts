
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-flash';

export function startChat(systemInstruction: string): Chat {
  return ai.chats.create({
    model,
    config: {
      systemInstruction: systemInstruction,
    },
  });
}

export async function sendMessage(chat: Chat, message: string): Promise<AsyncGenerator<string, void, unknown>> {
    const result = await chat.sendMessageStream({ message });
    
    async function* streamGenerator(): AsyncGenerator<string, void, unknown> {
        for await (const chunk of result) {
            const c = chunk as GenerateContentResponse;
            if (c.text) {
                yield c.text;
            }
        }
    }

    return streamGenerator();
}
