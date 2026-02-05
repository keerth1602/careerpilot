import axios from "axios";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-3.5-turbo";

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const GOOGLE_MODEL = process.env.GOOGLE_MODEL || "text-bison-001";

export async function generateAnswer(prompt: string): Promise<string> {
  if (OPENAI_API_KEY) {
    try {
      const url = "https://api.openai.com/v1/chat/completions";
      const resp = await axios.post(
        url,
        {
          model: OPENAI_MODEL,
          messages: [{ role: "user", content: prompt }],
          max_tokens: 800
        },
        {
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            "Content-Type": "application/json"
          }
        }
      );

      const choice = resp.data?.choices?.[0];
      const text = choice?.message?.content ?? choice?.text ?? "";
      return String(text).trim();
    } catch (err: any) {
      console.error("OpenAI request failed:", err?.response?.data || err.message || err);
      throw new Error("AI provider (OpenAI) request failed");
    }
  }

  if (GOOGLE_API_KEY) {
    try {
      // Uses Google Generative Language API (REST). Requires an API key or access token.
      const url = `https://generativelanguage.googleapis.com/v1beta2/models/${GOOGLE_MODEL}:generate?key=${GOOGLE_API_KEY}`;
      const resp = await axios.post(
        url,
        {
          prompt: { text: prompt },
          temperature: 0.2,
          maxOutputTokens: 800
        },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      const text = resp.data?.candidates?.[0]?.content ?? resp.data?.output?.[0]?.content ?? "";
      return String(text).trim();
    } catch (err: any) {
      console.error("Google generative request failed:", err?.response?.data || err.message || err);
      throw new Error("AI provider (Google) request failed");
    }
  }

  throw new Error("No AI provider configured. Set OPENAI_API_KEY or GOOGLE_API_KEY in backend .env");
}
