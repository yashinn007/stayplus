import { serverFetch } from "../server";

export const getTenantBookings = async (id) => {
  const result = await serverFetch(`/api/tenant/bookings/${id}`);
  return result;
};
