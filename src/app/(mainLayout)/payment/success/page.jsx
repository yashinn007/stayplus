import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { stripe } from "@/lib/stripe";
import { FiCheckCircle, FiHome, FiArrowRight, FiShield } from "react-icons/fi";
import { submitBooking } from "@/lib/api/bookings/action";

const SuccessContent = async ({ searchParams }) => {
  await connection();

  const { session_id } = await searchParams;

  if (!session_id) {
    redirect("/");
  }

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  if (session.status === "open") {
    redirect("/");
  }

  if (session.payment_status !== "paid") {
    redirect("/payment/cancel");
  }

  //after successfully peyment booking data will be store in database.
  const bookingData = {
    ...session?.metadata,
    stripeSessionId: session.id,
  };

  const res = await submitBooking(bookingData);

  if (!res.success) {
    console.error("Booking creation failed");
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/60 border border-gray-100 p-8 sm:p-10 text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <FiCheckCircle className="text-green-600 text-4xl" />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Payment Successful!
          </h1>

          <p className="text-gray-500 leading-relaxed mb-8">
            Your payment has been completed successfully.Your booking request is
            now wating for Property Owner approval, Check in Dashboard.
          </p>

          {/* Payment Status */}
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-8">
            <div className="flex items-center justify-center gap-2 text-green-700">
              <FiShield className="text-lg" />
              <span className="font-semibold text-sm">
                Payment Verified Successfully
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Link
              href="/dashboard/tenant/my-bookings"
              className="w-full flex items-center justify-center gap-2 bg-[#1B9BFB] text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200"
            >
              Go to Dashboard
              <FiArrowRight />
            </Link>

            <Link
              href="/"
              className="w-full flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3.5 px-6 rounded-xl transition-all duration-200"
            >
              <FiHome />
              Back to Home
            </Link>
          </div>

          {/* Footer */}
          <p className="text-xs text-gray-400 mt-8">
            Thank you for booking with StayPlue. We hope you enjoy your stay!
          </p>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6">
          © {new Date().getFullYear()} StayPlue. All rights reserved.
        </p>
      </div>
    </main>
  );
};

const SuccessPage = ({ searchParams }) => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 font-medium">
              Verifying your payment...
            </p>
          </div>
        </div>
      }
    >
      <SuccessContent searchParams={searchParams} />
    </Suspense>
  );
};

export default SuccessPage;
