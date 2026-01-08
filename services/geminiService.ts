
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAdvice = async (action: string, money: number, isWasteful: boolean) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Berikan saran singkat (maksimal 2 kalimat) untuk anak usia 5 tahun dalam bahasa Indonesia yang ramah dan ceria. 
      Konteks: Karakter Boni si Kelinci baru saja ${action}. 
      Uang Boni saat ini: ${money} koin. 
      Apakah dia boros? ${isWasteful ? 'Ya' : 'Tidak'}.
      Gunakan karakter "Oli si Burung Hantu Bijak".`,
      config: {
        systemInstruction: "Kamu adalah Oli si Burung Hantu Bijak, pembimbing finansial untuk anak-anak. Gunakan bahasa yang sangat sederhana, penuh semangat, dan mendidik.",
      },
    });
    return response.text || "Terus semangat belajar menabung ya, teman!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Wah, kamu hebat! Ayo kita kumpulkan lebih banyak koin!";
  }
};
