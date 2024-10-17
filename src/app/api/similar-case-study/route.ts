// app/api/contact/route.js
import { AUTH_HEADER_NAME, AUTH_KEY } from "@/config";
import dbConnect from "@/lib/connection";
import SimilarCaseStudy from "@/models/SimilarCaseStudy"; // Mongoose model
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  await dbConnect();

  try {
    // Get Authorization header
    const authHeader = request.headers.get(`${AUTH_HEADER_NAME}`);

    // Check if authHeader exists and matches the AUTH_KEY
    if (!authHeader || authHeader !== AUTH_KEY) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Parse the JSON body
    const body = await request.json();

    // Create a new case study
    const newCaseStudy = new SimilarCaseStudy(body);

    // Save the case study to the database
    await newCaseStudy.save();

    // Return success response
    return NextResponse.json(
      { success: true, data: newCaseStudy },
      { status: 201 }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        message: "Error submitting form",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}
