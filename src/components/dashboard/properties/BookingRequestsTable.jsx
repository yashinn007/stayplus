"use server";
import { Button, Table } from "@heroui/react";
import { FiCheck, FiX, FiCalendar, FiInbox } from "react-icons/fi";

// Format date
const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Payment status badge
const PaymentBadge = ({ status }) => {
  const isPaid = status === "successful";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        isPaid ? "bg-green-50 text-green-600" : "bg-yellow-50 text-yellow-600"
      }`}
    >
      {isPaid ? "PAID" : status?.toUpperCase() || "PENDING"}
    </span>
  );
};

// Booking status badge
const BookingBadge = ({ status }) => {
  const styles = {
    pending: "bg-yellow-50 text-yellow-600",
    approved: "bg-green-50 text-green-600",
    rejected: "bg-red-50 text-red-500",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-500"
      }`}
    >
      {status?.toUpperCase() || "PENDING"}
    </span>
  );
};

const BookingRequestsTable = async ({ bookings }) => {
  return (
    <section className="min-h-screen bg-[#e2f0fa] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Booking Requests
            </h1>

            <p className="mt-1 text-sm text-gray-500 md:text-base">
              Manage and track all your property booking requests.
            </p>
          </div>

          <span className="rounded-lg bg-[#E8F5FF] px-4 py-2 text-sm font-semibold text-[#1B9BFB]">
            {bookings.length} Bookings
          </span>
        </div>

        {/* Table Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* Card Heading */}
          <div className="border-b border-gray-100 px-5 py-5 md:px-7">
            <h2 className="text-lg font-semibold text-gray-900">
              Booking Listings
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Review tenant information and manage booking requests.
            </p>
          </div>

          {/* HeroUI Table */}
          <div className="p-2 md:p-4">
            <Table aria-label="Booking requests table">
              <Table.ScrollContainer>
                <Table.Content>
                  <Table.Header>
                    <Table.Column isRowHeader>USER NAME</Table.Column>
                    <Table.Column>EMAIL</Table.Column>
                    <Table.Column>PHONE</Table.Column>
                    <Table.Column>PRICE</Table.Column>
                    <Table.Column>RENT DATE</Table.Column>
                    <Table.Column>PAYMENT STATE</Table.Column>
                    <Table.Column>BOOKING STATE</Table.Column>
                    <Table.Column>Actions</Table.Column>
                  </Table.Header>

                  <Table.Body
                    items={bookings}
                    renderEmptyState={() => (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <FiInbox className="mb-3 text-4xl text-gray-300" />

                        <p className="font-semibold text-gray-600">
                          No booking requests found
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          New booking requests will appear here.
                        </p>
                      </div>
                    )}
                  >
                    {(booking) => (
                      <Table.Row id={String(booking._id)}>
                        {/* User Name */}
                        <Table.Cell>
                          <span className="whitespace-nowrap font-medium text-gray-800">
                            {booking.tenantName}
                          </span>
                        </Table.Cell>

                        {/* Email */}
                        <Table.Cell>
                          <span className="whitespace-nowrap text-sm text-gray-500">
                            {booking.tenantEmail}
                          </span>
                        </Table.Cell>

                        {/* Phone */}
                        <Table.Cell>
                          <span className="whitespace-nowrap text-sm text-gray-600">
                            {booking.tenantPhone}
                          </span>
                        </Table.Cell>

                        {/* Price */}
                        <Table.Cell>
                          <span className="whitespace-nowrap font-semibold text-gray-800">
                            ৳{booking.price}
                          </span>
                        </Table.Cell>

                        {/* Rent Date */}
                        <Table.Cell>
                          <div className="flex items-center gap-2 whitespace-nowrap text-sm text-gray-500">
                            <FiCalendar className="text-gray-400" />
                            {formatDate(booking.bookingDate)}
                          </div>
                        </Table.Cell>

                        {/* Payment State */}
                        <Table.Cell>
                          <PaymentBadge status={booking.paymentStatus} />
                        </Table.Cell>

                        {/* Booking State */}
                        <Table.Cell>
                          <BookingBadge status={booking.bookingStatus} />
                        </Table.Cell>

                        {/* Actions */}
                        <Table.Cell>
                          {booking.bookingStatus === "pending" ? (
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                className="flex items-center justify-center rounded-lg bg-[#E8F5FF] text-[#1B9BFB] transition-colors hover:bg-[#1B9BFB] hover:text-white"
                              >
                                <FiCheck />
                                Accept
                              </Button>

                              <Button
                                size="sm"
                                className="flex items-center justify-center rounded-lg bg-[#fad3d1] text-[#c10d00] transition-colors hover:bg-[#fa5246] hover:text-white"
                              >
                                <FiX />
                                Reject
                              </Button>
                            </div>
                          ) : (
                            <span className="text-xs font-medium text-gray-400">
                              No actions available
                            </span>
                          )}
                        </Table.Cell>
                      </Table.Row>
                    )}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
            </Table>
          </div>

          {/* Table Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 px-5 py-4 text-sm text-gray-400 md:px-7">
            <p>Showing {bookings.length} booking requests</p>
            <p>Manage your bookings easily.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingRequestsTable;
