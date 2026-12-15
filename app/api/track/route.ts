import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate event and metadata here
    // Save event to your database

    console.log("Tracking event:", body);

    return NextResponse.json({
      success: true,
    });
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
