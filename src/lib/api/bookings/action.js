"use server";

import { serverMutation } from "../server";

export const submitBooking = async (data) => {
  const resData = await serverMutation("/api/bookings", data);
  return resData;
};
