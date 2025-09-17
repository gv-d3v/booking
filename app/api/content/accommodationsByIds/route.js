import { connectMongoDB } from "@/app/lib/mongodb";
import Accommodation from "@/app/models/contentSchema";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const { ids } = await request.json();

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json({ message: "IDs must be an array." }, { status: 400 });
    }

    await connectMongoDB();

    const accommodation = await Accommodation.find({
      accommId: { $in: ids },
    });

    return NextResponse.json({ accommodation });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
