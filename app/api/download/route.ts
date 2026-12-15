import { NextRequest, NextResponse } from "next/server";
import { Agent } from "undici";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const dispatcher = new Agent({
  connections: 20,
  pipelining: 1,
  keepAliveTimeout: 60_000,
  keepAliveMaxTimeout: 60_000,
});

export async function GET(request: NextRequest) {
  try {
    const input = request.nextUrl.searchParams.get("url");

    if (!input) {
      return NextResponse.json({ error: "URL required" }, { status: 400 });
    }

    const url = new URL(input);

    if (url.protocol !== "https:") {
      return NextResponse.json({ error: "URL not allowed" }, { status: 403 });
    }

    const response = await fetch(url, {
      // Reuse connections
      dispatcher,
      redirect: "error",
      signal: AbortSignal.timeout(300_000),
    } as RequestInit);

    if (!response.ok || !response.body) {
      return NextResponse.json(
        { error: "Unable to fetch file" },
        { status: 502 },
      );
    }

    const contentType =
      response.headers.get("content-type") || "application/octet-stream";

    const disposition = response.headers.get("content-disposition") || "";

    let filename = "";

    const filenameMatch = disposition.match(
      /filename\*?=(?:UTF-8''|")?([^";]+)/i,
    );

    if (filenameMatch?.[1]) {
      try {
        filename = decodeURIComponent(
          filenameMatch[1].replace(/"/g, "").trim(),
        );
      } catch {
        filename = "";
      }
    }

    if (!filename) {
      filename = url.pathname.split("/").pop() || "download";
    }

    filename = filename.replace(/[\/\\:*?"<>|\r\n]/g, "_").trim();

    if (!filename || filename === "." || filename === "..") {
      filename = "download";
    }

    const headers = new Headers({
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });

    const contentLength = response.headers.get("content-length");

    if (contentLength) {
      headers.set("Content-Length", contentLength);
    }

    return new Response(response.body, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error("Download error:", error);

    return NextResponse.json({ error: "Download failed" }, { status: 500 });
  }
}
