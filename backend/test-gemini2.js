import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyAvBCIUQTvANE0mz-eci6Sp_YWBnmIm_9k";
const genAI = new GoogleGenerativeAI(apiKey);

async function checkModel(modelName) {
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent("Hi");
    console.log(`Success! ${modelName} works.`);
  } catch (err) {
    console.log(`Failed: ${modelName} - ${err.message}`);
  }
}

async function run() {
  await checkModel("gemini-1.5-flash-latest");
  await checkModel("gemini-pro");
  await checkModel("gemini-1.0-pro");
}

run();
