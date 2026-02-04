import { NextResponse } from "next/server";
import { mockRedTeamReport } from "@/lib/sentientflow/mock-data";

export async function POST() {
  // Simulate attack execution delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return NextResponse.json(mockRedTeamReport);
}
