import { connectMongoDB } from "@/app/lib/mongodb";
import Accommodation from "@/app/models/contentSchema";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    await connectMongoDB();

    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const skip = (page - 1) * limit;

    const destination = searchParams.get("destination");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const amenities = searchParams.getAll("amenities");
    const adults = parseInt(searchParams.get("adults") || "0");
    const children = parseInt(searchParams.get("children") || "0");

    const query = {};

    if (destination) {
      query.destination = new RegExp(destination, "i");
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }

    if (amenities && amenities.length > 0) {
      query.amenities = { $all: amenities };
    }

    const totalGuests = adults + children;
    if (totalGuests > 0) {
      query.guests = { $gte: totalGuests };
    }

    const accommodation = await Accommodation.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit);

    const total = await Accommodation.countDocuments(query);

    return NextResponse.json({ accommodation, total });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
