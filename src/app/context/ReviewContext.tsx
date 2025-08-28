"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface ReviewContextType {
  selectedReviews: number[];
  setSelectedReviews: React.Dispatch<React.SetStateAction<number[]>>;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider = ({ children }: { children: ReactNode }) => {
  const [selectedReviews, setSelectedReviews] = useState<number[]>([]);
  return (
    <ReviewContext.Provider value={{ selectedReviews, setSelectedReviews }}>
      {children}
    </ReviewContext.Provider>
  );
};

export const useReviewContext = () => {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error("useReviewContext must be used within ReviewProvider");
  }
  return context;
};
