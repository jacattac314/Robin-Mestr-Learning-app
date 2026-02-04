import { NextRequest, NextResponse } from "next/server";
import { mockAIAnalysis } from "@/lib/sentientflow/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const offset = parseInt(searchParams.get("offset") || "0", 10);

  const steps = mockAIAnalysis.chain_of_thought.slice(
    offset,
    offset + limit
  );

  return NextResponse.json({
    steps,
    total: mockAIAnalysis.chain_of_thought.length,
    limit,
    offset,
  });
}
