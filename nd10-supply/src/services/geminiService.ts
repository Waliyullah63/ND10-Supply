import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getProductDescription = async (productName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a professional B2B product description for a commercial construction supply item: ${productName}. Focus on durability, compliance (ADA), and technical specs. Keep it concise.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating description:", error);
    return "Professional grade commercial construction specialty item.";
  }
};
