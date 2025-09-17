import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import BookingUser from "@/app/models/bookinguser";
import { connectMongoDB } from "@/app/lib/mongodb";
import { isAuthenticated } from "@/app/middleware/routeAuth";

export async function POST(req) {
  const session = await isAuthenticated();

  if (!session) {
    return NextResponse.json({ error: "Access Denied" }, { status: 403 });
  }
  try {
    const { _id, name, email, password, images, role } = await req.json();

    await connectMongoDB();

    let updateFields = {
      $set: {
        name,
        email,
        images,
        role,
      },
    };

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateFields.$set.password = hashedPassword;
    }

    const user = await BookingUser.findOneAndUpdate({ _id }, updateFields);

    return NextResponse.json({ user });
  } catch (error) {
    console.log(error);
  }
}
