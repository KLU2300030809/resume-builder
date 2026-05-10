import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const enhanceProfessionalSummary = async (userContent) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: `Improve this professional resume summary:\n${userContent}` }],
        },
      ],
    });

    return result.response.text();
  } catch (error) {
    console.error("🔥 Gemini API ERROR:", error);
    throw error;
  }
};
