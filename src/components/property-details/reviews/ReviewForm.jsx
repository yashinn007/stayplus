"use client";

import { useState } from "react";
import { addReview } from "@/lib/api/reviews/action";
import { toast } from "react-hot-toast";

export default function ReviewForm({ propertyId, user, onReviewAdded }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!rating) {
      toast.error("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please write a comment");
      return;
    }

    try {
      setLoading(true);

      const reviewData = {
        propertyId,
        userId: user.id,
        userName: user.name,
        rating,
        comment: comment.trim(),
      };

      const result = await addReview(reviewData);

      if (result?.success) {
        toast.success("Review added successfully!");
        setRating(0);
        setComment("");
        onReviewAdded();
      } else {
        toast.error(result?.message || "Failed to add review");
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border p-5 space-y-4">
      <h3 className="text-lg font-semibold">Write a Review</h3>

      <div>
        <p className="mb-2 text-sm font-medium">Your Rating</p>

        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`text-2xl ${
                star <= rating ? "text-yellow-400" : "text-gray-300"
              }`}
              aria-label={`Rate ${star} stars`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="review-comment"
          className="mb-2 block text-sm font-medium"
        >
          Your Comment
        </label>

        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
          rows={4}
          maxLength={1000}
          className="w-full rounded-lg border p-3 outline-none focus:border-primary"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-primary border px-5 py-2.5 text-black disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}
