import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || "AIzaSyAvBCIUQTvANE0mz-eci6Sp_YWBnmIm_9k";
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash", // Used 2.5 because 1.5 is returning 404 for this specific key
});

function cleanText(text) {
  if (!text) return "";
  // Preserve English (ASCII printable + whitespace) and Hindi (Devanagari block \u0900-\u097F)
  // Replace everything else with a space to prevent garbage chars crashing the model
  let cleaned = text.replace(/[^\x20-\x7E\s\u0900-\u097F]/g, " ");
  // Remove extra spaces
  cleaned = cleaned.replace(/\s+/g, " ").trim();
  return cleaned;
}

export async function generateFlashcardsFromText(text) {
  try {
    if (!text || !text.trim()) {
      throw new Error("Text is required to generate flashcards.");
    }

    const cleanedText = cleanText(text);
    console.log("Cleaned text (length):", cleanedText.length);
    console.log("Sending to Gemini...");

    const prompt = `
      Convert the following content into flashcards.
      Return ONLY a valid JSON array. Do not include Markdown formatting or any explanation.

      Requirements:
      - Create a minimum of 10 flashcards if the content allows.
      - Keep questions concise and answers accurate.

      Format:
      [
        { "question": "...", "answer": "..." }
      ]

      Content:
      ${cleanedText}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let rawText = response.text();

    if (!rawText) {
      throw new Error("Gemini returned an empty flashcards response.");
    }

    console.log("Raw text from model:", rawText.slice(0, 100) + "...");

    // Remove markdown wrappers if model adds them.
    rawText = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .replace(/'''/g, "")
      .trim();

    let flashcardsData;
    try {
      flashcardsData = JSON.parse(rawText);
    } catch (parseError) {
      console.error("Failed to parse Gemini JSON output:", rawText);
      throw new Error("Gemini returned invalid JSON for flashcards.");
    }

    if (!Array.isArray(flashcardsData)) {
      throw new Error("Gemini flashcards response was not a valid array.");
    }

    return flashcardsData;
  } catch (error) {
    console.error("Error in generateFlashcardsFromText:", error);
    throw new Error(error.message || "Failed to generate flashcards from AI");
  }
}

export async function generateSummaryFromText(text) {
  try {
    if (!text || !text.trim()) {
      throw new Error("Text is required to generate summary.");
    }

    const cleanedText = cleanText(text);
    console.log("Cleaned text (length):", cleanedText.length);
    console.log("Sending to Gemini...");

    const prompt = `
      Create a concise, clean study summary from the content below.
      Return plain text only (no JSON, no code block fences).
      
      Requirements:
      - Use simple language.
      - 200–300 words max.
      - Structure with clear headings, bullet points, and short explanations.
      - Keep it easy to read.

      Content:
      ${cleanedText}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summaryText = response.text();

    if (!summaryText) {
      throw new Error("Gemini returned an empty summary response.");
    }

    return summaryText.trim();
  } catch (error) {
    console.error("Error in generateSummaryFromText:", error);
    throw new Error(error.message || "Failed to generate summary from AI");
  }
}
