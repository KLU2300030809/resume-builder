import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function test() {
  const model = genAI.getGenerativeModel({
    model: "models/gemini-1.0-pro",
  });

  const result = await model.generateContent(
    "Improve this professional summary: I am a developer with 3 years experience."
  );

  console.log(result.response.text());
}

test();
