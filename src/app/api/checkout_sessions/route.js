import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";

export async function POST(request) {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    const data = await request.json();
    const {
      tenantName,
      tenantEmail,
      tenantPhone,
      rentType,
      bookingDate,
      ownerName,
      ownerEmail,
      price,
      propertyTitle,
      propertyLocation,
      propertyId,
    } = data;

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      customer_email: tenantEmail,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: Number(price * 100),
            product_data: {
              name: propertyTitle,
              description: rentType,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        tenantName: tenantName,
        tenantEmail: tenantEmail,
        tenantPhone: tenantPhone,
        rentType: rentType,
        bookingDate: bookingDate,
        ownerName: ownerName,
        ownerEmail: ownerEmail,
        price: price,
        propertyTitle: propertyTitle,
        propertyLocation: propertyLocation,
        propertyId: propertyId,
      },
      mode: "payment",
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Checkout Error:", err);
    return NextResponse.json(
      { error: err.message || "Payment session creation failed" },
      { status: err.statusCode || 500 },
    );
  }
}
