import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ content: [{ text: "El asistente IDEA aún no tiene configurada la clave ANTHROPIC_API_KEY en Vercel." }] }, { status: 200 });
    }

    const anthropic = new Anthropic({ apiKey });
    const response = await anthropic.messages.create({
      model: body.model || "claude-sonnet-4-20250514",
      max_tokens: body.max_tokens || 1000,
      system: body.system || "Eres el Asistente IDEA, un asistente educativo inclusivo.",
      messages: body.messages || []
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ content: [{ text: "Ocurrió un error al conectar con el asistente IDEA." }] }, { status: 500 });
  }
}
