import { getOwnerBookings } from "@/lib/api/bookings/data";
import { getUser } from "@/lib/api/session";
import { Button, Spinner, Table } from "@heroui/react";
import { FiCheck, FiX, FiInbox, FiCalendar } from "react-icons/fi";
import { Suspense } from "react";
import AcceptBookingBtn from "./AcceptBookingBtn";
import RejectBookingBtn from "./RejectBookingBtn";

// Payment status styles
const getPaymentStyles = (status) => {
  switch (status?.toLowerCase()) {
    case "successful":
      return "bg-green-50 text-green-600 border-green-100";

    case "pending":
      return "bg-[#FFF8DB] text-[#A87800] border-[#FFE9A0]";

    case "failed":
      return "bg-red-50 text-red-500 border-red-100";

    default:
      return "bg-gray-100 text-gray-600 border-gray-200";
  }
};

// Booking status styles
const getBookingStyles = (status) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "bg-green-50 text-green-600 border-green-100";

    case "rejected":
      return "bg-red-50 text-red-500 border-red-100";

    case "pending":
      return "bg-[#FFF8DB] text-[#A87800] border-[#FFE9A0]";

    default:
      return "bg-gray-100 text-gray-600 border-gray-200";
  }
};

// Format booking date
const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Format price
const formatPrice = (price, rentType) => {
  const rentLabels = {
    daily: "/ day",
    weekly: "/ week",
    monthly: "/ month",
    yearly: "/ year",
  };

  return (
    <>
      <span className="font-semibold text-[#1F2937]">${price}</span>
      <span className="ml-1 text-xs text-gray-400">
        {rentLabels[rentType?.toLowerCase()] || ""}
      </span>
    </>
  );
};

const BookingRequestsContent = async () => {
  const user = await getUser();

  const bookings = await getOwnerBookings(user?.id);

  return (
    <section className="min-h-screen bg-[#e2f0fa] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1F2937]">
              Booking Requests
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage and track all your property booking requests.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#E8F5FF] px-4 py-2 text-sm font-semibold text-[#1B9BFB]">
              {bookings.length} Bookings
            </span>
          </div>
        </div>

        {/* Booking Requests Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {/* Table Heading */}
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-base font-semibold text-[#1F2937]">
              Booking Listings
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Review tenant information and manage booking requests.
            </p>
          </div>

          {/* Table */}
          <Table>
            <Table.ScrollContainer>
              <Table.Content
                aria-label="Booking requests table"
                className="min-w-250"
              >
                <Table.Header className="bg-[#F8FAFC]">
                  <Table.Column
                    isRowHeader
                    className="px-5 py-4 text-xs font-semibold text-gray-500"
                  >
                    USER NAME
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    PHONE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    PRICE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    RENT DATE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    PAYMENT STATUS
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    BOOKING STATUS
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500 text-center">
                    ACTIONS
                  </Table.Column>
                </Table.Header>

                <Table.Body>
                  {bookings.length > 0 ? (
                    bookings.map((booking) => (
                      <Table.Row
                        key={String(booking._id)}
                        className="border-b border-gray-100 transition-colors hover:bg-[#F5F9FF]"
                      >
                        {/* User Name */}
                        <Table.Cell className="px-5 py-4">
                          <p className="whitespace-nowrap text-sm font-semibold text-[#1F2937]">
                            {booking.tenantName || "N/A"}
                          </p>
                        </Table.Cell>

                        {/* Phone */}
                        <Table.Cell className="px-5 py-4">
                          <p className="whitespace-nowrap text-sm text-gray-600">
                            {booking.tenantPhone || "N/A"}
                          </p>
                        </Table.Cell>

                        {/* Price */}
                        <Table.Cell className="px-5 py-4">
                          <p className="whitespace-nowrap text-sm">
                            {formatPrice(booking.price, booking.rentType)}
                          </p>
                        </Table.Cell>

                        {/* Rent Date */}
                        <Table.Cell className="px-5 py-4">
                          <div className="flex items-center gap-2 whitespace-nowrap text-sm text-gray-600">
                            <FiCalendar className="text-gray-400" />
                            {formatDate(booking.bookingDate)}
                          </div>
                        </Table.Cell>

                        {/* Payment State */}
                        <Table.Cell className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${getPaymentStyles(booking.paymentStatus)}`}
                          >
                            {booking.paymentStatus?.toLowerCase() ===
                            "successful"
                              ? "Paid"
                              : booking.paymentStatus || "Pending"}
                          </span>
                        </Table.Cell>

                        {/* Booking State */}
                        <Table.Cell className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${getBookingStyles(booking.bookingStatus)}`}
                          >
                            {booking.bookingStatus || "Pending"}
                          </span>
                        </Table.Cell>

                        {/* Actions */}
                        <Table.Cell className="px-5 py-4">
                          <div className="flex items-center justify-center gap-2">
                            {booking.bookingStatus?.toLowerCase() ===
                            "pending" ? (
                              <>
                                <AcceptBookingBtn
                                  bookingId={booking._id}
                                ></AcceptBookingBtn>

                                <RejectBookingBtn
                                  bookingId={booking._id}
                                ></RejectBookingBtn>
                              </>
                            ) : booking.bookingStatus?.toLowerCase() ===
                              "rejected" ? (
                              <AcceptBookingBtn
                                bookingId={booking._id}
                              ></AcceptBookingBtn>
                            ) : booking.bookingStatus?.toLowerCase() ===
                              "approved" ? (
                              <RejectBookingBtn
                                bookingId={booking._id}
                              ></RejectBookingBtn>
                            ) : (
                              <span className="text-xs font-medium text-gray-400">
                                No actions available
                              </span>
                            )}
                          </div>
                        </Table.Cell>
                      </Table.Row>
                    ))
                  ) : (
                    <Table.Row>
                      <Table.Cell colSpan={8}>
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                          <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-[#E8F5FF]">
                            <FiInbox className="text-2xl text-[#1B9BFB]" />
                          </div>

                          <h3 className="font-semibold text-[#1F2937]">
                            No booking requests found
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            New booking requests will appear here.
                          </p>
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  )}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>

          {/* Table Footer */}
          <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-xs text-gray-500">
              Showing {bookings.length} booking requests
            </p>

            <p className="text-xs text-gray-400">
              Manage your booking requests easily.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Page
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
