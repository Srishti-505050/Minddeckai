import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";

const apiKey = "AIzaSyAvBCIUQTvANE0mz-eci6Sp_YWBnmIm_9k";
const genAI = new GoogleGenerativeAI(apiKey);

async function checkModels() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello");
    const response = await result.response;
    console.log("Success! Response from gemini-1.5-flash:", response.text());
  } catch (err) {
    fs.writeFileSync("gemini_error.txt", JSON.stringify(err, Object.getOwnPropertyNames(err), 2));
    console.error("Saved error to gemini_error.txt");
  }
}

checkModels();
