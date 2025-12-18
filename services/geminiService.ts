import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to prevent crashes in dev without key
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getEmpatheticAdvice = async (query: string): Promise<string> => {
  if (!ai) {
    return "Lo siento, no puedo conectar con el asistente en este momento. Por favor busca ayuda de un adulto de confianza.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Eres un asistente empático, cálido y seguro para una plataforma de ayuda contra el acoso escolar.
      Un usuario pregunta: "${query}".
      
      Responde de manera:
      1. Breve (máximo 3 oraciones).
      2. Extremadamente empática y validadora ("Siento que pases por esto", "No es tu culpa").
      3. No des consejos legales complejos, sugiere buscar apoyo profesional o usar las herramientas de la app.
      4. Usa un tono calmado, como un hermano mayor o consejero amable.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Flash model, minimal thinking needed for simple empathy
      }
    });

    return response.text || "No estás solo. Estamos aquí para escucharte.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Hubo un error al procesar tu consulta, pero recuerda que lo importante es tu seguridad. Busca a un adulto de confianza.";
  }
};