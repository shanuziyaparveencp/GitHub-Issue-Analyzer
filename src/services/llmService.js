import OpenAI from "openai";

export async function analyzeWithLLM(prompt) {
  if (!process.env.OPENAI_API_KEY) {
    return `
LLM unavailable (no API key provided).
Based on the issues, maintainers should prioritize
frequently reported bugs and blockers affecting core features.
`;
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    });

    return response.choices[0].message.content;
  } catch {
    return "LLM request failed gracefully.";
  }
}
