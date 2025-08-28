"use client";

import React, { useEffect, useState } from "react";
import { useReviewContext } from "../context/ReviewContext";

interface ReviewCategory {
  category: string;
  rating: number;
}

interface Review {
  id: number;
  listingName: string;
  guestName: string;
  type: string;
  status: string;
  rating: number | null;
  publicReview: string;
  reviewCategory: ReviewCategory[];
  submittedAt: string;
}

export default function PropertyPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const { selectedReviews } = useReviewContext();

  useEffect(() => {
    async function fetchReviews() {
      const res = await fetch("/api/reviews/hostaway");
      const data = await res.json();
      if (data.status === "success") setReviews(data.result);
    }
    fetchReviews();
  }, []);

  // shows selected reviews
  const visibleReviews = reviews.filter((r) => selectedReviews.includes(r.id));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Property Reviews</h1>
      {visibleReviews.length === 0 ? (
        <p>No reviews selected yet.</p>
      ) : (
        visibleReviews.map((r) => (
          <div key={r.id} className="mb-4 p-4 border rounded shadow bg-white">
            <h2 className="font-bold">{r.guestName}</h2>
            <p className="italic">{r.listingName}</p>
            <p className="mt-2">{r.publicReview}</p>
            <p className="mt-1 text-sm">
              Rating: {r.rating ?? "-"} | Submitted at: {r.submittedAt}
            </p>
            <p className="mt-1 text-sm">
              Categories:{" "}
              {r.reviewCategory.map((c) => `${c.category}: ${c.rating}`).join(", ")}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
