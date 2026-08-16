import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/lib/orders";
import { MODE_LIST } from "@/lib/catalog";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body || !MODE_LIST.includes(body.mode) || typeof body.itemCount !== "number" || typeof body.total !== "number") {
    return NextResponse.json({ error: "Invalid checkout payload" }, { status: 400 });
  }

  const order = createOrder(body.mode, body.itemCount, body.total);

  return NextResponse.json({
    id: order.id,
    mode: order.mode,
    etaMinutes: Math.round(order.etaMs / 60000),
  });
}
