import BookingRequestsTable from "@/components/dashboard/properties/BookingRequestsTable";
import { getOwnerBookings } from "@/lib/api/bookings/data";
import { getUser } from "@/lib/api/session";
import { Spinner } from "@heroui/react";
import { Suspense } from "react";

const BookingRequestsContent = async () => {
  const user = await getUser();
  const bookings = await getOwnerBookings(user?.id);

  return <BookingRequestsTable bookings={bookings || []} />;
};

const BookingRequestsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner color="primary" />
        </div>
      }
    >
      <BookingRequestsContent />
    </Suspense>
  );
};

export default BookingRequestsPage;
