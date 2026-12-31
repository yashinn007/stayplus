"use server";

import { serverMutation } from "../server";

export const addProperty = async (data) => {
  const resData = await serverMutation("/api/property", data);
  return resData;
};

export const updateProperty = async (id, data) => {
  const resData = await serverMutation(`/api/property/${id}`, data, "PATCH");
  return resData;
};

export const deleteProperty = async (id) => {
  const resData = await serverMutation(`/api/property/${id}`, null, "DELETE");
  return resData;
};

export const addFavoriteProperty = async (data) => {
  const resData = await serverMutation("/api/tenant/favorites", data);
  return resData;
};

export const deleteFavoriteProperty = async (propertyId, tenantId) => {
  const resData = await serverMutation(
    `/api/tenant/favorites/${propertyId}/${tenantId}`,
    null,
    "DELETE",
  );

  return resData;
};
