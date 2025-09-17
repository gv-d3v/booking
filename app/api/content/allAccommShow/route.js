import { connectMongoDB } from "@/app/lib/mongodb";
import Accommodation from "@/app/models/contentSchema";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectMongoDB();

    const accommodation = await Accommodation.find();

    return NextResponse.json({ accommodation }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.log(error);
  }
}
