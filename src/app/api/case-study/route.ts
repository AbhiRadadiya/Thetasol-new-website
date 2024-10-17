// app/api/contact/route.js
import { AUTH_HEADER_NAME, AUTH_KEY } from "@/config";
import dbConnect from "@/lib/connection";
import CaseStudy from "@/models/CaseStudy";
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

    // validate the unique slug or case study id
    const slugExists = await CaseStudy.findOne({
      $or: [{ caseStudyId: body.caseStudyId }, { slug: body.slug }],
    })
      .select("slug")
      .lean();

    if (slugExists) {
      return NextResponse.json(
        { success: false, error: "Slug or case study id already exists" },
        { status: 400 }
      );
    }

    const prevCaseStudy = await CaseStudy.findOne().sort({ caseStudyId: -1 });

    // Generate a new case study ID
    body.caseStudyId = prevCaseStudy ? prevCaseStudy.caseStudyId + 1 : 1;

    // Create a new case study
    const newCaseStudy = new CaseStudy(body);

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

// GET request to fetch case studies
export async function GET(request: Request) {
  try {
    // Connect to MongoDB
    await dbConnect();

    // Get the URL parameters (query string)
    const { searchParams } = new URL(request.url);

    // prepare json of searchParams
    const searchParamsJson: any = {};
    searchParams.forEach((value, key) => {
      searchParamsJson[key] = value;
    });

    // Extract the limit, sortBy, and sortOrder from the query string
    const limit = searchParams.get("limit") || "0";
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || -1;

    delete searchParamsJson.limit;
    delete searchParamsJson.sortBy;
    delete searchParamsJson.sortOrder;

    // Fetch all case studies
    const caseStudies = await CaseStudy.find(searchParamsJson)
      .sort({ [sortBy]: (sortOrder as 1 | -1) || -1 })
      .limit(parseInt(limit) || 0);

    // Return the found case studies
    return NextResponse.json(
      { success: true, data: caseStudies },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching case studies:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch case studies" },
      { status: 500 }
    );
  }
}
