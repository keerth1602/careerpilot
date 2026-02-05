import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { InterviewSession, EvaluationResult, Difficulty } from "../types";

// ✅ ONLY CHANGE IS HERE
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
});

export const generateNextQuestion = async (
  session: InterviewSession
): Promise<string> => {
  const history = session.messages
    .map(m => `${m.role.toUpperCase()}: ${m.content}`)
    .join('\n');

  const prompt = `
    You are an expert interviewer for a ${session.role.name} position.
    The difficulty level is ${session.difficulty}.
    This is question number ${session.currentQuestionIndex + 1} out of ${session.questionCount}.

    Based on the following conversation history, ask the next relevant interview question.
    If the user just answered a technical question, consider drilling deeper or moving to a behavioral question.
    Keep the question concise and professional.
    
    Current History:
    ${history}

    Ask the next question now:
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      temperature: 0.7,
      topP: 0.8,
    }
  });

  return response.text || "Could you tell me more about your experience in this field?";
};

export const evaluateInterview = async (
  session: InterviewSession
): Promise<EvaluationResult> => {
  const history = session.messages
    .map(m => `${m.role.toUpperCase()}: ${m.content}`)
    .join('\n');

  const prompt = `
    Analyze the following interview for a ${session.role.name} role at ${session.difficulty} difficulty.
    Provide a detailed evaluation based on:
    1. Clarity: How well-structured and clear the answers were.
    2. Technical Accuracy: Correctness of technical concepts.
    3. Confidence: Tone and decisiveness (inferred from text).
    4. Communication: Overall effectiveness of delivery.

    Interview History:
    ${history}

    Return the evaluation strictly in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          scores: {
            type: Type.OBJECT,
            properties: {
              clarity: { type: Type.NUMBER },
              technicalAccuracy: { type: Type.NUMBER },
              confidence: { type: Type.NUMBER },
              communication: { type: Type.NUMBER },
            },
            required: ["clarity", "technicalAccuracy", "confidence", "communication"]
          },
          overallScore: { type: Type.NUMBER },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          areasToImprove: { type: Type.ARRAY, items: { type: Type.STRING } },
          sampleBetterAnswer: { type: Type.STRING },
          finalSummary: { type: Type.STRING },
        },
        required: [
          "scores",
          "overallScore",
          "strengths",
          "areasToImprove",
          "sampleBetterAnswer",
          "finalSummary"
        ]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Failed to parse evaluation:", error);
    throw new Error("Evaluation parsing failed");
  }
};

