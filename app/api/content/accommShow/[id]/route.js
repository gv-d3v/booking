import { connectMongoDB } from "@/app/lib/mongodb";
import Accommodation from "@/app/models/contentSchema";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  try {
    await connectMongoDB();
    const { id } = params;
    const accommodation = await Accommodation.findOne({ accommId: id });

    if (!accommodation) {
      return NextResponse.json({ message: "Accommodation not found." }, { status: 404 });
    }

    return NextResponse.json({ accommodation });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
