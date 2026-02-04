import { NextRequest, NextResponse } from "next/server";
import { generateRoadmapFromTranscript, generateMockRoadmap } from "@/lib/ai";
import { GenerateRoadmapRequest, ApiError, GenerateRoadmapResponse } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRoadmapRequest = await request.json();

    if (!body.transcript || body.transcript.trim().length === 0) {
      return NextResponse.json(
        { error: "Transcript is required" } satisfies ApiError,
        { status: 400 }
      );
    }

    if (body.transcript.trim().length < 50) {
      return NextResponse.json(
        {
          error: "Transcript too short",
          details: "Please provide at least 50 characters of transcript content for meaningful analysis.",
        } satisfies ApiError,
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Use mock generation when no API key is configured
      const roadmap = generateMockRoadmap(body.transcript);
      return NextResponse.json({ roadmap } satisfies GenerateRoadmapResponse);
    }

    const roadmap = await generateRoadmapFromTranscript(body.transcript, apiKey);
    return NextResponse.json({ roadmap } satisfies GenerateRoadmapResponse);
  } catch (error) {
    console.error("Roadmap generation error:", error);

    const message =
      error instanceof Error ? error.message : "Unknown error occurred";

    return NextResponse.json(
      { error: "Failed to generate roadmap", details: message } satisfies ApiError,
      { status: 500 }
    );
  }
}
