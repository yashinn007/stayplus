import { getTenantBookings } from "@/lib/api/bookings/data";
import { getUser } from "@/lib/api/session";
import { Spinner } from "@heroui/react";
import { Suspense } from "react";
import { FiEye } from "react-icons/fi";

const MyBookingsContent = async () => {
  const user = await getUser();

  const bookings = await getTenantBookings(user?.id);

  const bookingList = Array.isArray(bookings) ? bookings : [];

  const getPaymentStatus = (status) => {
    return status === "successful" ? "Paid" : "Pending";
  };

  const getBookingStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#e2f0fa]  p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Bookings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track all your property bookings.
          </p>
        </div>

        <span
          className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#1B9BFB] hidden
          sm:block"
        >
          {bookingList.length} Bookings
        </span>
      </div>

      {/* Table Card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Card Header */}
        <div className="border-b border-gray-100 px-5 py-5">
          <h2 className="font-semibold text-gray-800">Booking Listings</h2>
          <p className="mt-1 text-xs text-gray-400">
            View and manage your booking information.
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">Property</th>
                <th className="px-5 py-4 font-medium">Location</th>
                <th className="px-5 py-4 font-medium">Rent Type</th>
                <th className="px-5 py-4 font-medium">Rent</th>
                <th className="px-5 py-4 font-medium">Payment</th>
                <th className="px-5 py-4 font-medium">Booking Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {bookingList.length > 0 ? (
                bookingList.map((booking) => (
                  <tr
                    key={booking._id || booking.id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* Property Title */}
                    <td className="px-5 py-5">
                      <p className="font-semibold text-gray-800">
                        {booking.propertyTitle}
                      </p>
                    </td>

                    {/* Location */}
                    <td className="px-5 py-5 text-sm text-gray-600">
                      {booking.propertyLocation}
                    </td>

                    {/* Rent type */}
                    <td className="px-5 py-5 text-sm text-gray-600">
                      {booking.rentType}
                    </td>

                    {/* Price */}
                    <td className="px-5 py-5 text-sm font-semibold text-gray-800">
                      ${Number(booking.price).toLocaleString("en-BD")}
                    </td>

                    {/* Payment Status */}
                    <td className="px-5 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          getPaymentStatus(booking.paymentStatus) === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {getPaymentStatus(booking.paymentStatus)}
                      </span>
                    </td>

                    {/* Booking Status */}
                    <td className="px-5 py-5">
                      <span
                        className={`rounded-full px-3 py-1 capitalize text-xs font-semibold ${getBookingStatusStyle(
                          booking.bookingStatus,
                        )}`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="h-64 text-center ">
                    <div className="flex flex-col items-center justify-center">
                      <div className="mb-3 rounded-full bg-blue-50 p-5">
                        <FiEye className="text-2xl text-[#1B9BFB]" />
                      </div>

                      <h3 className="font-semibold text-gray-800">
                        No bookings found
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        You have not booked any properties yet.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
          <span>Showing {bookingList.length} bookings</span>

          <span>Manage your bookings easily.</span>
        </div>
      </div>
    </div>
  );
};

const MyBookingsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner color="primary" />
        </div>
      }
    >
      <MyBookingsContent />
    </Suspense>
  );
};

export default MyBookingsPage;

// import { getTenantBookings } from "@/lib/api/bookings/data";
// import { getUser } from "@/lib/api/session";
// import { Spinner } from "@heroui/react";
// import { Suspense } from "react";

// const MyBokingsContent = async () => {
//   const user = await getUser();

//   const bookings = await getTenantBookings(user?.id);
//   const {
//     propertyTitle,
//     propertyLocation,
//     price,
//     paymentStatus,
//     bookingStatus,
//   } = bookings;
//   console.log(bookings);
//   return <div>My Bokings Page</div>;
// };

// const MyBokingsPage = async () => {
//   return (
//     <Suspense
//       fallback={
//         <div className="flex min-h-screen items-center justify-center ">
//           <Spinner color="primary" />
//         </div>
//       }
//     >
//       <MyBokingsContent />
//     </Suspense>
//   );
// };

// export default MyBokingsPage;
