"use server";

import { serverMutation } from "../server";

export const addProperty = async (data) => {
  const resData = await serverMutation("/api/property", data);
  return resData;
};
