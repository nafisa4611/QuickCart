import connectDb from "@/config/db";
import User from "@/models/User";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { userId } = getAuth(request);
    if (!userId) {
      return NextResponse.json({ success: false, message: "Not authenticated" });
    }

    const { cartData } = await request.json();

    // Ensure cartData is an object
    if (!cartData || typeof cartData !== "object") {
      return NextResponse.json({ success: false, message: "Invalid cart data" });
    }

    await connectDb();

    // Update cartItems
    const user = await User.findByIdAndUpdate(
      userId,
      { cartItems: cartData },
      { new: true, upsert: true } // creates user if missing (optional)
    );

    return NextResponse.json({ success: true, cartItems: user.cartItems });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message });
  }
}
