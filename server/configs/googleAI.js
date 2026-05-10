import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const enhanceProfessionalSummary = async (userContent) => {
  try {
    const response = await axios.post(
      process.env.GOOGLE_AI_ENDPOINT, // e.g., your Google AI Studio endpoint
      {
        prompt: userContent,
        maxOutputTokens: 256,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.GOOGLE_AI_API_KEY}`,
        },
      }
    );

    const enhancedContent = response.data.candidates?.[0]?.output || "";
    return enhancedContent;
  } catch (err) {
    console.error("Google AI request error:", err.response?.data || err.message);
    throw err;
  }
};
