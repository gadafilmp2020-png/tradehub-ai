import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

// Initialize the client
// NOTE: We assume process.env.API_KEY is available as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_FLASH = "gemini-2.5-flash";

/**
 * Analyzes an image to generate a product listing (title, desc, price, category).
 */
export const generateListingFromImage = async (base64Image: string): Promise<any> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity, but could vary
              data: base64Image,
            },
          },
          {
            text: "Analyze this image and generate a sales listing. Return a JSON object with keys: title (string), description (short marketing copy), category (one of: Electronics, Fashion, Home, Sports, Toys, Other), and estimatedPrice (number in USD).",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            category: { type: Type.STRING },
            estimatedPrice: { type: Type.NUMBER },
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Image Analysis Error:", error);
    throw error;
  }
};

/**
 * Chat with the AI assistant about the store's inventory.
 */
export const chatWithAssistant = async (
  history: { role: string; parts: { text: string }[] }[],
  message: string,
  inventory: Product[]
) => {
  try {
    const inventoryContext = JSON.stringify(
      inventory.map((p) => ({
        id: p.id,
        title: p.title,
        price: p.price,
        category: p.category,
      }))
    );

    const chat = ai.chats.create({
      model: MODEL_FLASH,
      config: {
        systemInstruction: `You are a helpful shopping assistant for TradeHub. 
        Here is the current product inventory in JSON format: ${inventoryContext}. 
        Answer user questions about products, recommend items based on their needs, and compare prices. 
        Keep answers concise and friendly.`,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I'm having trouble connecting to the network right now.";
  }
};
