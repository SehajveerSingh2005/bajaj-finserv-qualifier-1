import axios from "axios";

export async function askAI(question) {
  try {
    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Answer the following question in exactly ONE WORD only.\n\nQuestion: ${question}`
              }
            ]
          }
        ]
      }
    );

    const text =
      res.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error("Empty AI response");

    const words = text.trim().replace(/[^\w\s]/g, "").split(/\s+/);
    return words[words.length - 1];

  } catch {
    throw new Error("AI service unavailable");
  }
}
