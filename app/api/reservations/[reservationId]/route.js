import { NextResponse } from "next/server";
import { connectMongoDB } from "@/app/lib/mongodb";
import { isAuthenticated } from "@/app/middleware/routeAuth";
import Reservation from "@/app/models/reservation";

export async function PUT(req, { params }) {
  const session = await isAuthenticated();
  if (!session) {
    return NextResponse.json({ error: "Access Denied" }, { status: 403 });
  }

  try {
    const { reservationId } = params;
    const { date, note } = await req.json();
    const [startDate, endDate] = date.map(d => new Date(d));

    await connectMongoDB();

    const existingReservation = await Reservation.findOne({
      accomodationId: (await Reservation.findOne({ reservationId })).accomodationId,
      reservationId: { $ne: reservationId },
      $or: [{ "date.0": { $lt: endDate }, "date.1": { $gt: startDate } }],
    });

    if (existingReservation) {
      return NextResponse.json({ message: "Selected dates are already booked by someone else." }, { status: 409 });
    }

    const updatedReservation = await Reservation.findOneAndUpdate({ reservationId }, { date, note }, { new: true });

    return NextResponse.json({ message: "Reservation updated.", reservation: updatedReservation }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error updating reservation." }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const session = await isAuthenticated();
  if (!session) {
    return NextResponse.json({ error: "Access Denied" }, { status: 403 });
  }

  try {
    const { reservationId } = params;
    await connectMongoDB();
    await Reservation.deleteOne({ reservationId });
    return NextResponse.json({ message: "Reservation canceled." }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error canceling reservation." }, { status: 500 });
  }
}
