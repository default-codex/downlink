import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const types = ["ADSENSE", "HTML", "BANNER", "POPUP"];

const positions = [
  "HEADER",
  "HOMEPAGE",
  "SIDEBAR",
  "DOWNLOAD",
  "FOOTER",
  "POPUP",
];

export async function GET() {
  try {
    await requireAdmin();

    const ads = await prisma.advertisement.findMany({
      orderBy: { priority: "desc" },
    });

    return NextResponse.json(ads);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();

    const body = await request.json();

    if (
      typeof body.name !== "string" ||
      !types.includes(body.type) ||
      !positions.includes(body.position)
    ) {
      return NextResponse.json(
        { error: "Invalid advertisement data" },
        { status: 400 },
      );
    }

    const ad = await prisma.advertisement.create({
      data: {
        name: body.name.slice(0, 120),
        type: body.type,
        position: body.position,
        content: typeof body.content === "string" ? body.content : null,
        imageUrl: typeof body.imageUrl === "string" ? body.imageUrl : null,
        targetUrl: typeof body.targetUrl === "string" ? body.targetUrl : null,
        enabled: Boolean(body.enabled),
        priority: Number.isInteger(body.priority)
          ? Math.max(-100, Math.min(body.priority, 100))
          : 0,
        startAt: body.startAt ? new Date(body.startAt) : null,
        endAt: body.endAt ? new Date(body.endAt) : null,
      },
    });

    return NextResponse.json(ad);
  } catch {
    return NextResponse.json(
      { error: "Unauthorized or invalid request" },
      { status: 401 },
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await requireAdmin();

    const body = await request.json();

    if (typeof body.id !== "string" || typeof body.enabled !== "boolean") {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const ad = await prisma.advertisement.update({
      where: { id: body.id },
      data: { enabled: body.enabled },
    });

    return NextResponse.json(ad);
  } catch {
    return NextResponse.json(
      { error: "Update failed or unauthorized" },
      { status: 400 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await requireAdmin();

    const { id } = await request.json();

    if (typeof id !== "string") {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    await prisma.advertisement.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Delete failed or unauthorized" },
      { status: 400 },
    );
  }
}
