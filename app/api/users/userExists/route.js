import { connectMongoDB } from "@/app/lib/mongodb";
import BookingUser from "@/app/models/bookinguser";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await connectMongoDB();
    const { email } = await req.json();
    
    const user = await BookingUser.findOne({ email }).select("email");
    return NextResponse.json({ user });
  } catch (error) {
    console.log(error);
  }
}
