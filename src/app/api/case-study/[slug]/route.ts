import { NextResponse } from "next/server";
import CaseStudy from "@/models/CaseStudy"; // Mongoose model
import SimilarCaseStudy from "@/models/SimilarCaseStudy"; // Mongoose model
import dbConnect from "@/lib/connection";

// GET request to fetch a case study by slug (dynamic path param)
export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    // Connect to MongoDB
    await dbConnect();

    // Extract the slug from the path params
    const { slug } = params;

    // Fetch the case study by slug
    const caseStudy: any = await CaseStudy.findOne({ slug }).lean();

    // If case study is not found, return 404
    if (!caseStudy) {
      return NextResponse.json(
        { success: false, error: "Case study not found" },
        { status: 404 }
      );
    }

    const similarCaseStudiesData: any = await SimilarCaseStudy.findOne({
      rootCaseStudy: caseStudy._id,
    })
      .populate(
        "similarCaseStudies",
        "slug shortName shortDescription displayImage"
      )
      .lean();

    caseStudy.similarCaseStudies = similarCaseStudiesData?.similarCaseStudies;

    // Return the found case study
    return NextResponse.json(
      { success: true, data: caseStudy },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching case study:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch case study" },
      { status: 500 }
    );
  }
}

// Update request to update a case study by slug (dynamic path param)
export async function PUT(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    // Connect to MongoDB
    await dbConnect();

    // Extract the slug from the path params
    const { slug } = params;

    // Fetch the case study by slug
    const caseStudy: any = await CaseStudy.findOne({ slug });

    // If case study is not found, return 404
    if (!caseStudy) {
      return NextResponse.json(
        { success: false, error: "Case study not found" },
        { status: 404 }
      );
    }

    // Parse the request body as JSON
    const body = await request.json();

    // Update the case study
    await CaseStudy.updateOne({ slug }, body);

    // Return success response
    return NextResponse.json(
      { success: true, message: "Case study updated successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to update case study" },
      { status: 500 }
    );
  }
}
