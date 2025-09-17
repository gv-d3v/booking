import { NextResponse } from "next/server";
import { connectMongoDB } from "@/app/lib/mongodb";
import { isAuthenticated } from "@/app/middleware/routeAuth";
import Reservation from "@/app/models/reservation";

export async function POST(req) {
  const session = await isAuthenticated();
  if (!session) {
    return NextResponse.json({ error: "Access Denied" }, { status: 403 });
  }

  try {
    const { reservationId, userId, accomodationId, fullName, email, phoneNumber, date, note, paymentType } = await req.json();
    const [startDate, endDate] = date.map(d => new Date(d));

    await connectMongoDB();

    const existingReservation = await Reservation.findOne({
      accomodationId,
      $or: [{ "date.0": { $lt: endDate }, "date.1": { $gt: startDate } }],
    });

    if (existingReservation) {
      return NextResponse.json({ message: "Selected dates are already booked." }, { status: 409 });
    }

    await Reservation.create({ reservationId, userId, accomodationId, fullName, email, phoneNumber, date, note, paymentType });

    return NextResponse.json({ message: "Reservation created." }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "An error occurred during reservation." }, { status: 500 });
  }
}
