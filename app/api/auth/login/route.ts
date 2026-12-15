import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.email !== "string" ||
    typeof body.password !== "string"
  ) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 400 });
  }

  const email = process.env.ADMIN_EMAIL;
  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (!email || !hash) {
    return NextResponse.json(
      { error: "Admin configuration missing" },
      { status: 500 },
    );
  }

  if (
    body.email.trim().toLowerCase() !== email.toLowerCase() ||
    !(await bcrypt.compare(body.password, hash))
  ) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 },
    );
  }

  await createSession();

  return NextResponse.json({ success: true });
}
