"use client";

import { deleteReview } from "@/lib/api/reviews/action";
import { toast } from "react-hot-toast";
import { useState } from "react";

export default function ReviewCard({ review, userId, onDelete }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const result = await deleteReview(review._id, userId);

      if (result?.success) {
        toast.success("Review deleted successfully!");
        onDelete();
      } else {
        toast.error(result?.message || "Failed to delete review");
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const date = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString()
    : "";

  return (
    <div className="border-b py-5 last:border-b-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold">{review.userName}</h4>

          <p className="mt-1 text-sm text-gray-500">{date}</p>
        </div>

        {userId === review.userId && (
          <button
            onClick={handleDelete}
            disabled={loading}
            className="text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        )}
      </div>

      <div className="my-2 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={
              star <= review.rating ? "text-yellow-400" : "text-gray-300"
            }
          >
            ★
          </span>
        ))}
      </div>

      <p className="text-sm leading-6 text-gray-600">{review.comment}</p>
    </div>
  );
}
