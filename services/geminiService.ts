
import { GoogleGenAI, Type } from "@google/genai";

// Initialize GoogleGenAI strictly using process.env.API_KEY as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const parseSmartTask = async (input: string) => {
  try {
    // Calling generateContent with the appropriate model and system instruction prompt.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Parse the following Arabic text and extract task details (Title, Description, Date in YYYY-MM-DD, and Time in HH:MM). Output in JSON. Text: "${input}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            dueDate: { type: Type.STRING },
            dueTime: { type: Type.STRING }
          },
          required: ["title", "dueDate"]
        }
      }
    });

    // Accessing response.text directly (getter property).
    const jsonStr = response.text || '{}';
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Task Parsing Error:", error);
    return null;
  }
};
