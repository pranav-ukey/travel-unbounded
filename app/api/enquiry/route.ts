import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{7,15}$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      countryCode,
      contactNumber,
      email,
      dateOfTravel,
      numberOfPeople,
      hotelCategory,
      numberOfChildren,
    } = body;

    // Required fields
    if (
      !fullName ||
      !countryCode ||
      !contactNumber ||
      !email ||
      !dateOfTravel ||
      numberOfPeople === undefined ||
      !hotelCategory
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide all required enquiry details.",
        },
        { status: 400 }
      );
    }

    // Name validation
    if (typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid full name.",
        },
        { status: 400 }
      );
    }

    // Phone validation
    if (
      typeof contactNumber !== "string" ||
      !phoneRegex.test(contactNumber)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid contact number.",
        },
        { status: 400 }
      );
    }

    // Email validation
    if (typeof email !== "string" || !emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    // Date validation
    const travelDate = new Date(`${dateOfTravel}T00:00:00`);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (
      Number.isNaN(travelDate.getTime()) ||
      travelDate <= today
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Travel date must be a valid future date.",
        },
        { status: 400 }
      );
    }

    // People validation
    const people = Number(numberOfPeople);

    if (!Number.isInteger(people) || people < 1) {
      return NextResponse.json(
        {
          success: false,
          message: "Number of people must be at least 1.",
        },
        { status: 400 }
      );
    }

    // Children validation
    const children = Number(numberOfChildren ?? 0);

    if (!Number.isInteger(children) || children < 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Number of children cannot be negative.",
        },
        { status: 400 }
      );
    }

    // Hotel validation
    const allowedHotels = ["Standard", "Deluxe", "Luxury"];

    if (!allowedHotels.includes(hotelCategory)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid hotel category.",
        },
        { status: 400 }
      );
    }

    // Database
    await connectDB();

    const enquiry = await Enquiry.create({
      fullName: fullName.trim(),
      countryCode,
      contactNumber,
      email: email.trim().toLowerCase(),
      dateOfTravel,
      numberOfPeople: people,
      hotelCategory,
      numberOfChildren: children,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        enquiryId: enquiry._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry API error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}