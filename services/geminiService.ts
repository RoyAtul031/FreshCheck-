import { GoogleGenAI, Type } from "@google/genai";
import { FoodAnalysis, FreshnessLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFoodImage = async (base64Image: string, mimeType: string): Promise<FoodAnalysis> => {
  try {
    // Strip the data URL prefix if present (e.g., "data:image/jpeg;base64,")
    const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: "Analyze this image of food. Identify the item, evaluate its freshness/quality (Fresh, Okay, or Avoid), provide visual evidence, shelf life estimate, and storage advice."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            foodName: { type: Type.STRING, description: "Name of the food item identified" },
            freshnessLevel: { 
              type: Type.STRING, 
              enum: ["Fresh", "Okay", "Avoid", "Unknown"],
              description: "The overall verdict on freshness" 
            },
            confidenceScore: { type: Type.NUMBER, description: "Confidence score from 0 to 100" },
            visualIndicators: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "List of visual cues used for diagnosis (e.g., brown spots, firm skin)" 
            },
            reasoning: { type: Type.STRING, description: "Detailed explanation of the verdict" },
            storageTips: { type: Type.STRING, description: "Advice on how to store this specific item to prolong freshness" },
            nutritionalHighlights: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Key nutritional benefits of this food"
            },
            estimatedShelfLife: { type: Type.STRING, description: "Estimated time before it spoils" }
          },
          required: ["foodName", "freshnessLevel", "confidenceScore", "visualIndicators", "reasoning", "storageTips", "estimatedShelfLife"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    const data = JSON.parse(text);
    
    // Map string enum to strong type
    let freshness = FreshnessLevel.UNKNOWN;
    switch(data.freshnessLevel) {
      case 'Fresh': freshness = FreshnessLevel.FRESH; break;
      case 'Okay': freshness = FreshnessLevel.OKAY; break;
      case 'Avoid': freshness = FreshnessLevel.AVOID; break;
    }

    return {
      ...data,
      freshnessLevel: freshness
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze food quality. Please try again.");
  }
};