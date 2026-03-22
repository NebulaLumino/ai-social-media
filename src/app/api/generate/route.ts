import { NextRequest, NextResponse } from "next/server";

function getClient() {
  const OpenAI = require("openai");
  return new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });
}

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    if (!input?.trim()) return NextResponse.json({ error: "Input is required" }, { status: 400 });
    const client = getClient();
    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are an expert Crisis Communications specialist.\n\nProvide: 1) Situation Assessment (severity, reach, trajectory) 2) Response Strategy (tone, approach, key messages) 3) Escalation Decision Tree 4) Approved Messaging Templates: initial acknowledgment (first 30 min), official statement (1-2 hours), platform-specific responses (Twitter, Instagram, LinkedIn), customer service escalation 5) Recovery Communication Plan 6) Things NOT to do 7) Monitoring recommendations.\n\nTone should match brand values. Be specific — not generic corporate speak.` },
        { role: "user", content: `Generate crisis response plan:\n\n${input}` },
      ],
      temperature: 0.6, max_tokens: 3000,
    });
    return NextResponse.json({ result: response.choices[0]?.message?.content || "No result generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
