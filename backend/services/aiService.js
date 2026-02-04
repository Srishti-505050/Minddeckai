import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateFlashcardsFromText(text) {
  const model = genAI.getGenerativeModel({
    model: "models/gemini-1.5-pro"
  });

  const prompt = `
Convert the following content into flashcards.
Return ONLY valid JSON.

Format:
[
  { "question": "...", "answer": "..." }
]

Content:
${text}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const rawText = response.text();

  // 🔐 Gemini kabhi kabhi extra text bhej deta hai
  const jsonStart = rawText.indexOf("[");
  const jsonEnd = rawText.lastIndexOf("]") + 1;

  return JSON.parse(rawText.slice(jsonStart, jsonEnd));
}


























