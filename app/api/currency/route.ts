import { NextResponse } from "next/server";

import { getCurrencyRates } from "@/lib/api/currency";

export async function GET() {
  try {
    const rates = await getCurrencyRates();
    return NextResponse.json({ ok: true, rates });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : "Unknown error" },
      { status: 200 },
    );
  }
}

