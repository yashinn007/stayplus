import { serverFetch } from "../server";

// GET REVIEWS
export const getReviews = async (propertyId) => {
  const result = await serverFetch(`/api/reviews/${propertyId}`);
  return result;
};
