import { serverFetch } from "../server";

export const getOwnerProperties = async (id) => {
  const result = await serverFetch(`/api/property/${id}`);
  return result;
};
