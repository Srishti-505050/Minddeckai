import fs from "fs";

const apiKey = "AIzaSyAvBCIUQTvANE0mz-eci6Sp_YWBnmIm_9k";

async function listModels() {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await res.json();
    fs.writeFileSync("gemini_models.json", JSON.stringify(data, null, 2));
    console.log("Saved models to gemini_models.json");
  } catch (err) {
    console.error("Error fetching models:", err);
  }
}

listModels();
