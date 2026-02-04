import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const name = file.name.toLowerCase();
    if (!name.endsWith(".csv") && !name.endsWith(".xes")) {
      return NextResponse.json(
        { error: "Invalid file format. Please upload a .csv or .xes file." },
        { status: 400 }
      );
    }

    const text = await file.text();
    const lines = text.trim().split("\n");

    if (lines.length < 2) {
      return NextResponse.json(
        { error: "File is empty or contains only headers." },
        { status: 400 }
      );
    }

    // Parse CSV headers
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
    const requiredHeaders = ["caseid", "activity", "timestamp"];
    const missing = requiredHeaders.filter(
      (h) => !headers.some((hdr) => hdr.includes(h))
    );

    if (missing.length > 0) {
      return NextResponse.json(
        {
          error: `Missing required columns: ${missing.join(", ")}. Expected: CaseID, Activity, Timestamp.`,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      processId: `proc_${Date.now()}`,
      fileName: file.name,
      rowCount: lines.length - 1,
      columns: headers,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Upload processing failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
