import dotenv from "dotenv";
dotenv.config();

import ai from "./configs/ai.js";

async function testAI() {
  const messages = [
    { role: "system", content: "You are an expert in resume writing." },
    { role: "user", content: "I am a developer with 3 years experience." }
  ];

  try {
    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages,
      max_tokens: 200,
      temperature: 0.7,
    });

    console.log("OpenAI response:", response.choices[0].message.content);
  } catch (error) {
    console.error("OpenAI request failed:", error);
  }
}

testAI();
