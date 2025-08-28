import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    // Path to your JSON file
    const filePath = path.join(process.cwd(), "data", "hostaway-reviews.json");

    // Read and parse the JSON
    const jsonData = fs.readFileSync(filePath, "utf-8");
    const reviews = JSON.parse(jsonData);

    // Normalize the reviews
    const normalized = reviews.result.map((review: any) => ({
      id: review.id,
      listingName: review.listingName,
      guestName: review.guestName,
      type: review.type,
      status: review.status,
      rating: review.rating,
      publicReview: review.publicReview,
      reviewCategory: review.reviewCategory,
      submittedAt: review.submittedAt,
    }));

    return NextResponse.json({ status: "success", result: normalized });
  } catch (err) {
    return NextResponse.json({ status: "error", message: "Failed to load reviews" });
  }
}
