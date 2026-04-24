import { NextResponse } from "next/server";

import { getAllNews } from "@/lib/news";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const items = getAllNews().filter((n) => (category ? n.category === category : true));
  return NextResponse.json({ ok: true, items });
}

