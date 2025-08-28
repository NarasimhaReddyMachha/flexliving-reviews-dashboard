"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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

export default function DashboardPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const { selectedReviews, setSelectedReviews } = useReviewContext();
  const [filterGuest, setFilterGuest] = useState("");
  const [filterRating, setFilterRating] = useState<number | "">("");

  // Fetch reviews from API
  useEffect(() => {
    async function fetchReviews() {
      const res = await fetch("/api/reviews/hostaway");
      const data = await res.json();
      if (data.status === "success") {
        setReviews(data.result);
      }
    }
    fetchReviews();
  }, []);

  // Toggle selection of reviews
  const toggleSelect = (id: number) => {
    setSelectedReviews((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Filter reviews
  const filteredReviews = reviews.filter(
    (r) =>
      r.guestName.toLowerCase().includes(filterGuest.toLowerCase()) &&
      (filterRating === "" || (r.rating ?? 0) >= filterRating)
  );

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-4">FlexLiving Dashboard</h2>
        <ul>
          <li className="mb-2 hover:text-blue-500">
            <Link href="/">Home</Link>
          </li>
          <li className="mb-2 hover:text-blue-500">
            <Link href="/property">Properties</Link>
          </li>
          <li className="mb-2 hover:text-blue-500">
            <Link href="/dashboard">Reviews</Link>
          </li>
          <li className="mb-2 hover:text-blue-500">
            <Link href="/settings">Settings</Link>
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Reviews Dashboard</h1>
        </header>

        {/* Filters */}
        <div className="mb-4 flex space-x-4">
          <input
            type="text"
            placeholder="Filter by guest name"
            value={filterGuest}
            onChange={(e) => setFilterGuest(e.target.value)}
            className="border px-2 py-1 rounded"
          />
          <input
            type="number"
            placeholder="Min rating"
            value={filterRating}
            onChange={(e) => setFilterRating(Number(e.target.value))}
            className="border px-2 py-1 rounded"
          />
        </div>

        {/* Reviews Table */}
        <div className="bg-white p-4 rounded shadow overflow-auto">
          {filteredReviews.length === 0 ? (
            <p>Loading reviews...</p>
          ) : (
            <table className="w-full table-auto border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-2 py-1">Select</th>
                  <th className="border px-2 py-1">Listing</th>
                  <th className="border px-2 py-1">Guest</th>
                  <th className="border px-2 py-1">Review</th>
                  <th className="border px-2 py-1">Rating</th>
                  <th className="border px-2 py-1">Submitted At</th>
                </tr>
              </thead>
              <tbody>
                {filteredReviews.map((r) => (
                  <tr key={r.id}>
                    <td className="border px-2 py-1 text-center">
                      <input
                        type="checkbox"
                        checked={selectedReviews.includes(r.id)}
                        onChange={() => toggleSelect(r.id)}
                      />
                    </td>
                    <td className="border px-2 py-1">{r.listingName}</td>
                    <td className="border px-2 py-1">{r.guestName}</td>
                    <td className="border px-2 py-1">{r.publicReview}</td>
                    <td className="border px-2 py-1">{r.rating ?? "-"}</td>
                    <td className="border px-2 py-1">{r.submittedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}
