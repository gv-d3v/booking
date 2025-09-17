
import { NextResponse } from "next/server";
import BookingUser from "@/app/models/bookinguser";
import { connectMongoDB } from "@/app/lib/mongodb";
import { isAuthenticated } from "@/app/middleware/routeAuth";

export async function DELETE(req) {
  const session = await isAuthenticated();

  if (!session) {
    return NextResponse.json({ error: "Access Denied" }, { status: 403 });
  }
  try {
    await connectMongoDB();
    const id = await req.json();

    await BookingUser.deleteOne({ _id: id });

    return NextResponse.json(true);
  } catch (error) {
    console.log(error);
  }
}
