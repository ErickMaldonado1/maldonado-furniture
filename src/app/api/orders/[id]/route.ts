import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/features/auth/auth.options";
import { OrderService } from "@/features/orders/order.service";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  let orderId: string | undefined;
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { id } = await params;
    orderId = id;
    const body = await req.json();
    const { status } = body;

    if (!status) {
      return new NextResponse("Status is required", { status: 400 });
    }

    const order = await OrderService.updateOrderStatus(id, status);

    return NextResponse.json(order);
  } catch (error: unknown) {
    const err = error instanceof Error ? error : new Error("Internal error");
    console.error("[ORDER_PATCH] Detailed Error:", {
      message: err.message,
      stack: err.stack,
      id: orderId,
    });
    return new NextResponse(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
