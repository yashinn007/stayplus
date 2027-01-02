"use client";
import { UpdateBookingStatus } from "@/lib/api/bookings/action";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";

const RejectBookingBtn = ({ bookingId }) => {
  const route = useRouter();
  const handelOnClick = async (bookingId) => {
    const res = await UpdateBookingStatus(bookingId, "rejected");

    if (res.modifiedCount > 0) {
      toast.success("Booking has been Rejected.");
      route.refresh();
    } else {
      toast.error("Something went wrong!");
    }
  };
  return (
    <Button
      size="sm"
      onClick={() => handelOnClick(bookingId)}
      className="flex items-center justify-center rounded-lg bg-[#fad3d1] text-[#c10d00] transition-colors hover:bg-[#fa5246] hover:text-white"
    >
      <FiX />
      Reject
    </Button>
  );
};

export default RejectBookingBtn;
