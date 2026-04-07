import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyAvBCIUQTvANE0mz-eci6Sp_YWBnmIm_9k";

async function listModels() {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await res.json();
    if (data.models) {
      console.log("Available models:");
      data.models.forEach(m => console.log(m.name, "-", m.supportedGenerationMethods.join(", ")));
    } else {
      console.log("No models found or error:", data);
    }
  } catch (err) {
    console.error("Error fetching models:", err);
  }
}

listModels();
