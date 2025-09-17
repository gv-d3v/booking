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

    const { accomodationId } = await req.json();

    await connectMongoDB();

    const reservations = await Reservation.find({ accomodationId });

    const reservedDates = reservations.map(reservation => ({
      start: reservation.date[0],
      end: reservation.date[1],
    }));

    return NextResponse.json({ reservedDates }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.log(error);
  }
}
