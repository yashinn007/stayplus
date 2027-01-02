import BookingRequestsTable from "@/components/dashboard/properties/BookingRequestsTable";
import { Spinner } from "@heroui/react";
import { Suspense } from "react";

const BookingRequestsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner color="primary" />
        </div>
      }
    >
      <BookingRequestsTable />
    </Suspense>
  );
};

export default BookingRequestsPage;
