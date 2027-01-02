"use server";

import { serverMutation } from "../server";

export const submitBooking = async (data) => {
  const resData = await serverMutation("/api/bookings", data);
  return resData;
};

export const UpdateBookingStatus = async (bookingId, status) => {
  const resData = await serverMutation(
    `/api/owner/bookings/${bookingId}`,
    { status },
    "PATCH",
  );
  return resData;
};
