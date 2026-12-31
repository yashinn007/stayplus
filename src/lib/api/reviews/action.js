"use server";

import { serverMutation } from "../server";

// ADD REVIEW
export const addReview = async (reviewData) => {
  const resData = await serverMutation("/api/reviews", reviewData);
  return resData;
};

// DELETE REVIEW
export const deleteReview = async (id, userId) => {
  const resData = await serverMutation(
    `/api/reviews/${id}?userId=${encodeURIComponent(userId)}`,
    null,
    "DELETE",
  );

  return resData;
};
