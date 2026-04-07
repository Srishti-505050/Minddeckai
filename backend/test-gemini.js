import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyAvBCIUQTvANE0mz-eci6Sp_YWBnmIm_9k";
const genAI = new GoogleGenerativeAI(apiKey);

async function checkModels() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello?");
    const response = await result.response;
    console.log("Success! Response from gemini-1.5-flash:", response.text());
  } catch (err) {
    console.error("Error accessing gemini-1.5-flash:", err);
  }
}

checkModels();
