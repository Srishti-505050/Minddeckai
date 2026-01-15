import dotenv from "dotenv";

dotenv.config();

console.log("ENV LOADED:", {
  OPENAI: !!process.env.OPENAI_API_KEY,
  PORT: process.env.PORT,
}); 
  