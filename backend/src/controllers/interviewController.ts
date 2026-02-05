import { Request, Response } from "express";
import { generateAnswer } from "../config/aiClient";

export const handleAsk = async (req: Request, res: Response) => {
  try {
    const { question, role } = req.body;

    if (!question || typeof question !== "string") {
      return res.status(400).json({ error: "Invalid or missing 'question' field" });
    }
    if (!role || typeof role !== "string") {
      return res.status(400).json({ error: "Invalid or missing 'role' field" });
    }

    const prompt = `You are an interviewer for the role of ${role}. Ask and answer interview questions professionally. Question: ${question}`;

    const answer = await generateAnswer(prompt);

    return res.json({ answer });
  } catch (err: any) {
    console.error("handleAsk error:", err);
    return res.status(500).json({ error: err.message || "Internal server error" });
  }
};
