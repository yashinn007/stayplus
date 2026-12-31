import AddFavoriteButton from "@/components/property-details/AddFavoriteButton";
import { BookNowModal } from "@/components/property-details/BookNowModal";
import ReviewSection from "@/components/property-details/reviews/ReviewSection";
import { getSingleProperty } from "@/lib/api/properties/data";
import { getUser } from "@/lib/api/session";
import { Spinner } from "@heroui/react";
import Image from "next/image";
import { Suspense } from "react";
import {
  FiArrowUpRight,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiDroplet,
  FiHome,
  FiInfo,
  FiMail,
  FiMapPin,
  FiMaximize2,
  FiShare2,
  FiShield,
  FiWifi,
  FiWind,
} from "react-icons/fi";
import { MdFiberDvr } from "react-icons/md";

const PropertyDetailsContent = async ({ params }) => {
  const { id } = await params;
  const propertyData = await getSingleProperty(id);
  const user = await getUser();

  if (!propertyData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg font-semibold text-gray-500">
          Property not found.
        </p>
      </div>
    );
  }

  const {
    _id,
    title,
    location,
    propertyType,
    status,
    image,
    bedrooms,
    bathrooms,
    propertySize,
    amenities = [],
    description,
    extraFeatures,
    rent,
    rentType,
    ownerName,
    ownerEmail,
  } = propertyData;

  const formattedRentType = rentType
    ? rentType.charAt(0).toUpperCase() + rentType.slice(1).toLowerCase()
    : "Period";

  const formattedPropertyType = propertyType
    ? propertyType.charAt(0).toUpperCase() + propertyType.slice(1)
    : "Property";

  const amenityIcons = {
    WiFi: FiWifi,
    "Air Conditioning": FiWind,
    Security: FiShield,
  };

  return (
    <main className=" bg-white pb-16">
      <div className=" px-4 py-8 sm:px-6 lg:px-8">
        {/* Property Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFD33E] px-3 py-1 text-xs font-bold text-gray-900">
                {formattedPropertyType}
              </span>

              <span className="flex items-center gap-1 text-xs font-medium text-green-600">
                <FiCheckCircle />
                {status === "approved" ? "Verified Property" : status}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              {title}
            </h1>

            <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
              <FiMapPin className="text-[#1B9BFB]" />
              {location}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-[#1B9BFB] hover:text-[#1B9BFB]"
            >
              <FiShare2 size={16} />
              Share
            </button>

            {/* favorite button */}
            <AddFavoriteButton
              propertyId={_id}
              tenantId={user?.id}
            ></AddFavoriteButton>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* Left Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Property Image */}
            <div className="relative h-70 overflow-hidden rounded-2xl bg-gray-100 sm:h-100">
              {image ? (
                <Image
                  src={image}
                  alt={title}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-gray-400">
                  <FiHome size={48} />
                </div>
              )}
            </div>

            {/* Property Overview */}
            <section className="grid grid-cols-2 gap-3 rounded-2xl border border-gray-200 p-4 sm:grid-cols-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-[#1B9BFB]">
                  <MdFiberDvr size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    {bedrooms || 0}
                  </p>
                  <p className="text-xs text-gray-500">Bedrooms</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-[#1B9BFB]">
                  <FiDroplet size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    {bathrooms || 0}
                  </p>
                  <p className="text-xs text-gray-500">Bathrooms</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-[#1B9BFB]">
                  <FiMaximize2 size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    {propertySize || 0}
                  </p>
                  <p className="text-xs text-gray-500">Sq. Ft.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-[#1B9BFB]">
                  <FiHome size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    {formattedPropertyType}
                  </p>
                  <p className="text-xs text-gray-500">Property Type</p>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">
                About This Property
              </h2>

              <p className="text-sm leading-7 text-gray-600">
                {description || "No description available."}
              </p>

              {extraFeatures && (
                <div className="mt-5 rounded-xl bg-blue-50 p-4">
                  <h3 className="mb-2 flex items-center gap-2 font-semibold text-gray-900">
                    <FiInfo className="text-[#1B9BFB]" />
                    Additional Features
                  </h3>
                  <p className="text-sm leading-6 text-gray-600">
                    {extraFeatures}
                  </p>
                </div>
              )}
            </section>

            {/* Amenities */}
            <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
              <h2 className="mb-5 text-xl font-bold text-gray-900">
                What This Property Offers
              </h2>

              {amenities.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {amenities.map((amenity, index) => {
                    const Icon = amenityIcons[amenity] || FiCheckCircle;

                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 rounded-xl bg-gray-50 p-4"
                      >
                        <Icon className="text-xl text-[#1B9BFB]" />
                        <span className="text-sm font-medium text-gray-700">
                          {amenity}
                        </span>
                        <FiCheck className="ml-auto text-green-500" />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No amenities listed.</p>
              )}
            </section>

            {/* Owner Information */}
            <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
              <h2 className="mb-5 text-xl font-bold text-gray-900">
                Property Owner
              </h2>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-xl font-bold text-[#1B9BFB]">
                    {ownerName?.charAt(0)?.toUpperCase() || "O"}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      {ownerName || "Property Owner"}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">Property Owner</p>
                  </div>
                </div>

                <a
                  href={`mailto:${ownerEmail}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#1B9BFB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1681d3]"
                >
                  <FiMail />
                  Contact Owner
                  <FiArrowUpRight />
                </a>
              </div>
            </section>
            {/* review & comment */}
            {/* Review & Comment */}
            <ReviewSection propertyId={id} user={user} />
          </div>

          {/* Right Sidebar - Booking Card */}
          <aside className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg shadow-gray-100">
              {/* Price Header */}
              <div className="bg-[#1B9BFB] p-5 text-white">
                <p className="text-sm font-medium text-blue-50">Rental Price</p>

                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-bold">{rent}</span>
                  <span className="text-sm text-blue-50">
                    $/ {rentType || "period"}
                  </span>
                </div>
              </div>

              <div className="space-y-5 p-5">
                {/* Location */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800">
                    Property Location
                  </label>
                  <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-3">
                    <FiMapPin className="text-[#1B9BFB]" />
                    <span className="text-sm text-gray-700">{location}</span>
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-800">
                    Rental Details
                  </label>

                  <div className="space-y-3 rounded-xl bg-gray-50 p-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Property Type</span>
                      <span className="font-semibold text-gray-800">
                        {formattedPropertyType}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Rental Period</span>
                      <span className="font-semibold text-gray-800">
                        {formattedRentType}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Availability</span>
                      <span className="font-semibold text-green-600">
                        {status === "approved" ? "Verified" : status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Booking CTA */}
                <div className="rounded-xl bg-blue-50 p-4">
                  <div className="mb-2 flex items-center gap-2 font-bold text-gray-900">
                    <FiCalendar className="text-[#1B9BFB]" />
                    Ready to Book?
                  </div>

                  <p className="text-xs leading-5 text-gray-600">
                    Interested in this property? Contact the owner to discuss
                    your reservation.
                  </p>
                </div>

                <BookNowModal
                  id={id}
                  user={user}
                  propertyData={propertyData}
                ></BookNowModal>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                  <FiShield className="text-green-500" />
                  Book with confidence
                </div>

                <p className="text-center text-xs text-gray-400">
                  Contact the owner for reservation details.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

const PropertyDetailPage = ({ params }) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner />
        </div>
      }
    >
      <PropertyDetailsContent params={params} />
    </Suspense>
  );
};

export default PropertyDetailPage;
