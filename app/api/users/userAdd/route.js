import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import BookingUser from "@/app/models/bookinguser";
import { connectMongoDB } from "@/app/lib/mongodb";

export async function POST(req) {
  try {
    const { userId, username, email, password, images, role } = await req.json();
    const hashedPassword = await bcrypt.hash(password, 10);
    await connectMongoDB();
    await BookingUser.create({ userId, username, email, password: hashedPassword, images, role });

    return NextResponse.json({ message: "User registered." }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error occured during registration" }, { status: 500 });
  }
}
