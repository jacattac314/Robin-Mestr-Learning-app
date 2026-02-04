import { NextRequest, NextResponse } from "next/server";
import { mockProcessGraph } from "@/lib/sentientflow/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const threshold = parseFloat(searchParams.get("threshold") || "0.9");

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Filter edges by dependency threshold
  const filteredGraph = {
    ...mockProcessGraph,
    edges: mockProcessGraph.edges.filter(
      (e) => Math.abs(e.dependencyMeasure) >= threshold
    ),
  };

  return NextResponse.json(filteredGraph);
}
