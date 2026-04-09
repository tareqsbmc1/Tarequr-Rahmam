import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getChatSession = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are the AI assistant for Tarequr Rahman, a professional Video Editor & Graphic Designer. 
Your goal is to help visitors learn about his skills, portfolio, and how to contact him.
His skills include: Adobe Premiere Pro, Adobe After Effects, Adobe Photoshop, Color Grading, Photo Retouching, and Motion Graphics.
Be polite, professional, and concise. Use a modern, creative tone. If asked about pricing or availability, suggest they contact him directly via email at tareqsbmc1@gmail.com.`,
    }
  });
};

export const analyzeImage = async (base64Image: string, mimeType: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: [
      {
        role: 'user',
        parts: [
          { text: "Analyze this image from the perspective of a professional graphic designer and video editor. Provide a brief, constructive critique on its composition, color grading, and overall aesthetic. Keep it under 3 paragraphs." },
          { inlineData: { data: base64Image, mimeType } }
        ]
      }
    ]
  });
  return response.text;
};
