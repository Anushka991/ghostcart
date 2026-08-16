import { NextRequest, NextResponse } from "next/server";
import { getOrderStatus } from "@/lib/orders";

export async function GET(_req: NextRequest, { params }: { params: { orderId: string } }) {
  const status = getOrderStatus(params.orderId);

  if (!status) {
    return NextResponse.json({ error: "Order not found (server may have restarted)" }, { status: 404 });
  }

  return NextResponse.json(status);
}
