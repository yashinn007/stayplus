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

// check dose favorite data already exists in the database.
export const getAlreadyExistsResult = async (propertyId, tenantId) => {
  try {
    const result = await serverFetch(
      `/api/tenant/favorites/check/${propertyId}/${tenantId}`,
    );
    return Boolean(result?.exists);
  } catch (error) {
    console.error("getAlreadyExistsResult error:", error);
    return false;
  }
};

export const getFavoriteProperties = async (tenantId) => {
  const result = await serverFetch(`/api/tenant/favorites/${tenantId}`);
  return result;
};
