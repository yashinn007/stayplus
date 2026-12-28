import { Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiDroplet,
  FiMapPin,
  FiMaximize2,
} from "react-icons/fi";
import { MdFiberDvr } from "react-icons/md";

const PropertyCard = ({ property }) => {
  const {
    _id,
    title,
    image,
    location,
    rent,
    rentType,
    propertyType,
    bedrooms,
    bathrooms,
    propertySize,
    status,
  } = property;

  return (
    <Card className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Property Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 32vw, (min-width: 768px) 45vw, 95vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Badge */}
        <div className="absolute left-4 top-4">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold capitalize text-green-600 shadow-sm">
            <FiCheckCircle size={14} />
            {status}
          </span>
        </div>

        {/* Property Type */}
        <div className="absolute right-4 top-4">
          <span className="rounded-full bg-[#FFD33E] px-3 py-1.5 text-xs font-semibold capitalize text-gray-900 shadow-sm">
            {propertyType}
          </span>
        </div>
      </div>

      {/* Property Information */}
      <Card.Content className="gap-0 p-5">
        {/* Title & Location */}
        <div>
          <h2 className="line-clamp-1 text-lg font-bold text-gray-900 transition-colors group-hover:text-[#1B9BFB]">
            {title}
          </h2>

          <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
            <FiMapPin className="shrink-0 text-[#1B9BFB]" size={16} />
            {location}
          </p>
        </div>

        {/* Rent */}
        <div className="mt-5 flex items-center justify-between rounded-xl bg-blue-50/70 px-4 py-3">
          <span className="text-sm font-medium text-gray-600">
            {rentType.toUpperCase()}
          </span>

          <div className="text-right">
            <span className="text-xl font-bold text-[#1B9BFB]">
              ${Number(rent).toLocaleString("en-IN")}
            </span>
            <span className="ml-1 text-xs text-gray-500">/ {rentType}</span>
          </div>
        </div>

        {/* Property Features */}
        <div className="mt-5 grid grid-cols-3 divide-x divide-gray-200 border-y border-gray-100 py-4">
          <div className="flex flex-col items-center gap-1">
            <MdFiberDvr className="text-[#1B9BFB]" size={19} />
            <span className="text-sm font-semibold text-gray-800">
              {bedrooms}
            </span>
            <span className="text-xs text-gray-500">Beds</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <FiDroplet className="text-[#1B9BFB]" size={19} />
            <span className="text-sm font-semibold text-gray-800">
              {bathrooms}
            </span>
            <span className="text-xs text-gray-500">Baths</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <FiMaximize2 className="text-[#1B9BFB]" size={19} />
            <span className="text-sm font-semibold text-gray-800">
              {Number(propertySize).toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-gray-500">Sq Ft</span>
          </div>
        </div>

        {/* View Details Button */}
        <div className="mt-5">
          <Link
            href={`/all-properties/${_id}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B9BFB] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1681d3]"
          >
            View Details
            <FiArrowUpRight size={17} />
          </Link>
        </div>
      </Card.Content>
    </Card>
  );
};
export default PropertyCard;
