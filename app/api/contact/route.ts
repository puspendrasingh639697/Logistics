import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        {
          success: false,
          error: "Name, email, phone number, and message are required.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if same email or same phone already exists
    const existingInquiry = await Inquiry.findOne({
      $or: [{ email }, { phone }],
    }).lean();

    if (existingInquiry) {
      const matchedField =
        existingInquiry.email === email ? "email address" : "phone number";

      return NextResponse.json(
        {
          success: false,
          error: `Is ${matchedField} se inquiry pehle hi submit ho chuki hai.`,
        },
        { status: 409 }
      );
    }

    const savedInquiry = await Inquiry.create({
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json(
      { success: true, id: savedInquiry._id },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save inquiry." },
      { status: 500 }
    );
  }
}