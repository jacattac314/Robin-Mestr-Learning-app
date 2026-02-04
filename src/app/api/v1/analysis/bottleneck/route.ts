import { NextResponse } from "next/server";
import {
  mockDashboardData,
  mockAIAnalysis,
} from "@/lib/sentientflow/mock-data";

export async function POST() {
  // Simulate AI analysis delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return NextResponse.json({
    dashboard: mockDashboardData,
    analysis: mockAIAnalysis,
  });
}
