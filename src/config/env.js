import dotenv from "dotenv";
dotenv.config();

const required = ["OFFICIAL_EMAIL", "GEMINI_API_KEY"];

required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing env variable: ${key}`);
  }
});
