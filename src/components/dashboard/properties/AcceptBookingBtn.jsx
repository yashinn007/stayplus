"use client";
import { UpdateBookingStatus } from "@/lib/api/bookings/action";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiCheck } from "react-icons/fi";

const AcceptBookingBtn = ({ bookingId }) => {
  const route = useRouter();
  const handelOnClick = async (bookingId) => {
    const res = await UpdateBookingStatus(bookingId, "approved");

    if (res.modifiedCount > 0) {
      toast.success("Booking has been Approved.");
      route.refresh();
    } else {
      toast.error("Something went wrong!");
    }
  };
  return (
    <Button
      size="sm"
      onClick={() => handelOnClick(bookingId)}
      className="flex items-center justify-center rounded-lg bg-[#E8F5FF] text-[#1B9BFB] transition-colors hover:bg-[#1B9BFB] hover:text-white"
    >
      <FiCheck />
      Accept
    </Button>
  );
};

export default AcceptBookingBtn;
