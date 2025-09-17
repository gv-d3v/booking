import { connectMongoDB } from "@/app/lib/mongodb";
import { isAuthenticated } from "@/app/middleware/routeAuth";
import Reservation from "@/app/models/reservation";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const session = await isAuthenticated();
    if (!session) {
      return NextResponse.json({ error: "Access Denied" }, { status: 403 });
    }
    await connectMongoDB();
    const { currentUserId } = await req.json();

    const reservations = await Reservation.find({ userId: currentUserId });

    return NextResponse.json({ reservations }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.log(error);
  }
}
