
import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "../types";

export const getBrandEthos = async (lang: Language): Promise<any> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const langNames = {
    pt: "Portuguese",
    en: "English",
    es: "Spanish",
    fr: "French"
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a poetic and sophisticated brand manifesto, mission statement, and 4 core values for a high-end boutique fashion brand called 'Pure Elegance' in ${langNames[lang]}. The tone should be luxurious, timeless, and minimalist.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            manifesto: { type: Type.STRING },
            mission: { type: Type.STRING },
            values: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["manifesto", "mission", "values"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No text returned from Gemini");
    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Error fetching ethos from Gemini, using fallback:", error);
    
    const fallbacks = {
      pt: {
        manifesto: "Na quietude da simplicidade, encontramos o rugido do verdadeiro estilo.",
        mission: "Curar um guarda-roupa atemporal para a alma moderna.",
        values: ["Autenticidade", "Precisão", "Sustentabilidade", "Atemporalidade"]
      },
      en: {
        manifesto: "In the silence of simplicity, we find the roar of true style.",
        mission: "To curate a timeless wardrobe for the modern soul.",
        values: ["Authenticity", "Precision", "Sustainability", "Timelessness"]
      },
      es: {
        manifesto: "En el silencio de la sencillez, encontramos el rugido del verdadero estilo.",
        mission: "Curar un armario atemporal para el alma moderna.",
        values: ["Autenticidad", "Precisión", "Sostenibilidad", "Atemporalidad"]
      },
      fr: {
        manifesto: "Dans le silence de la simplicité, nous trouvons le rugissement du vrai style.",
        mission: "Organiser une garde-robe intemporelle pour l'âme moderne.",
        values: ["Authenticité", "Précision", "Durabilité", "Intemporalité"]
      }
    };
    
    return fallbacks[lang] || fallbacks.pt;
  }
};
