import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateFlashcards(text) {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are an API that outputs ONLY valid JSON. No markdown. No explanation.",
      },
      {
        role: "user",
        content: `
Create flashcards from the text below.

Rules:
- Output ONLY JSON
- Strict JSON array
- Each item: { "question": "", "answer": "" }

Text:
${text}
        `,
      },
    ],
  });

  return JSON.parse(response.choices[0].message.content);
}
























