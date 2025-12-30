import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateFlashcards(text) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
Generate 3 flashcards from the text below.
Return JSON only in this format:
[
  { "question": "...", "answer": "..." }
]

TEXT:
${text}
`;

  const result = await model.generateContent(prompt);
  const response = result.response.text();

  return JSON.parse(response);
}












