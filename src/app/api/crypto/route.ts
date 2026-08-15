import { NextResponse } from "next/server";
import { fetchCryptoPrices } from "@/lib/crypto";

export async function GET() {
  try {
    const assets = await fetchCryptoPrices();
    return NextResponse.json({ assets });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch crypto prices";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
