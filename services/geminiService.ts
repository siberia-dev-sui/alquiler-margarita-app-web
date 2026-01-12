
import { GoogleGenAI } from "@google/genai";
import { Property } from "../types";

export const getGeminiRecommendation = async (userPrompt: string, properties: Property[]): Promise<string> => {
  // Fix: Initialize GoogleGenAI using the process.env.API_KEY directly as a named parameter
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const propertiesContext = properties.map(p => 
    `${p.name} (${p.type}): $${p.price}/noche en ${p.location}. Amenidades: ${p.amenities.join(', ')}.`
  ).join('\n');

  // Fix: Use systemInstruction in the config for better persona control and model guidance
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userPrompt,
    config: {
      systemInstruction: `Actúa como un conserje de lujo experto en la Isla Margarita.
      Aquí tienes las propiedades disponibles:
      ${propertiesContext}

      Recomienda la mejor opción basándote en su perfil. Sé amable, profesional y destaca por qué esa opción es ideal para ellos. Responde en español.`,
      temperature: 0.7,
      topP: 0.95,
      maxOutputTokens: 500
    }
  });

  // Fix: Directly access the .text property from the GenerateContentResponse object
  return response.text || "Lo siento, no pude procesar tu solicitud en este momento.";
};
