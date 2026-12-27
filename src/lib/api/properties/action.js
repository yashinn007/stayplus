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
