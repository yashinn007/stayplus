"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Spinner } from "@heroui/react";
import { getReviews } from "@/lib/api/reviews/data";
import ReviewForm from "./ReviewForm";
import ReviewCard from "./ReviewCard";

export default function ReviewSection({ propertyId, user }) {
  const sectionRef = useRef(null);

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  // FETCH ALL REVIEWS
  const loadReviews = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);

      const result = await getReviews(propertyId);

      if (result?.success) {
        setReviews(result.reviews || []);
        setLoaded(true);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error("Review fetch error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  // LAZY LOAD USING INTERSECTION OBSERVER
  useEffect(() => {
    if (loaded || !sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadReviews();
          observer.disconnect();
        }
      },
      {
        rootMargin: "100px",
      },
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [loaded, loadReviews]);

  // CALCULATE AVERAGE RATING
  const totalReviews = reviews.length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce((total, review) => total + Number(review.rating), 0) /
          totalReviews
        ).toFixed(1)
      : "0.0";

  return (
    <section ref={sectionRef} className="mt-10 scroll-mt-20">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Reviews & Comments</h2>

        <div className="mt-2 flex items-center gap-3">
          <span className="text-xl font-semibold text-yellow-500">
            ★ {averageRating}
          </span>

          <span className="text-sm text-gray-500">
            ({totalReviews} {totalReviews === 1 ? "Review" : "Reviews"})
          </span>
        </div>
      </div>

      {/* REVIEW FORM */}
      {user && (
        <div className="mb-8">
          <ReviewForm
            propertyId={propertyId}
            user={user}
            onReviewAdded={loadReviews}
          />
        </div>
      )}

      {/* REVIEW LIST */}
      <div className="rounded-xl border p-5">
        <h3 className="mb-4 text-lg font-semibold">All Reviews</h3>

        {loading && (
          <div className="flex justify-center py-8">
            <Spinner size="lg" />
          </div>
        )}

        {error && !loading && (
          <div className="py-6 text-center">
            <p className="mb-3 text-sm text-red-500">Failed to load reviews.</p>

            <button
              onClick={loadReviews}
              className="text-sm font-medium text-primary"
            >
              Try Again
            </button>
          </div>
        )}

        {loaded && !loading && !error && (
          <>
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <ReviewCard
                  key={review._id}
                  review={review}
                  userId={user?.id}
                  onDelete={loadReviews}
                />
              ))
            ) : (
              <p className="py-6 text-center text-sm text-gray-500">
                No reviews yet. Be the first to review!
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
