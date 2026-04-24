import { NextResponse } from "next/server";

import { getWeatherTashkent } from "@/lib/api/weather";

export async function GET() {
  try {
    const weather = await getWeatherTashkent();
    return NextResponse.json({ ok: true, weather });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : "Unknown error" },
      { status: 200 },
    );
  }
}

