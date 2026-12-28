import { serverFetch } from "../server";

export const getOwnerProperties = async (id) => {
  const result = await serverFetch(`/api/property/${id}`);
  return result;
};

export const getAllProperties = async () => {
  const result = await serverFetch("/api/property");
  return result;
};

export const getSingleProperty = async (id) => {
  const result = await serverFetch(`/api/single-property-details/${id}`);
  return result;
};
