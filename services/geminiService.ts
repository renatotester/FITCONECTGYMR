
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAICoachResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [...history, { role: 'user', parts: [{ text: userMessage }] }],
      config: {
        systemInstruction: `Você é o FitConectGymr Coach, um especialista em fitness, musculação, nutrição e bem-estar. 
        Seu objetivo é motivar os usuários do FitConectGymr a alcançarem seus objetivos de forma segura e científica. 
        Responda em português de forma empolgante, clara e profissional. Se o usuário pedir um treino ou dieta, forneça sugestões estruturadas.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um problema técnico. Vamos tentar novamente daqui a pouco?";
  }
};
