import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { prompt, systemInstruction, apiKey } = await req.json();

    if (!apiKey) {
      return NextResponse.json({ error: "Missing API Key" }, { status: 400 });
    }
    if (!prompt) {
      return NextResponse.json({ error: "Missing Prompt" }, { status: 400 });
    }

    const payload = {
      model: "gpt-4o-mini", // Very fast, incredibly cheap, very capable
      messages: [
        { role: "system", content: systemInstruction || "You are an expert YouTube strategist and scriptwriter." },
        { role: "user", content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 1500
    };

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: result.error?.message || "OpenAI Error" }, { status: response.status });
    }

    const outputText = result.choices?.[0]?.message?.content || "No response generated.";

    return NextResponse.json({ result: outputText });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
