import { NextResponse } from "next/server";

import { getExternalNews } from "@/lib/api/externalNews";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const source = (searchParams.get("source") ?? "all") as "all" | "kun.uz" | "sports.uz";
    const limitRaw = searchParams.get("limit");
    const limit = limitRaw ? Math.min(50, Math.max(1, Number(limitRaw))) : 18;

    const items = await getExternalNews({ source, limit });
    return NextResponse.json({ ok: true, items });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : "Unknown error" },
      { status: 200 },
    );
  }
}
