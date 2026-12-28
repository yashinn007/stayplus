import PropertyCard from "@/components/all-properties/PropertyCard";
import { getAllProperties } from "@/lib/api/properties/data";
import { Spinner } from "@heroui/react";
import { Suspense } from "react";

const AllPropertiesContent = async () => {
  const properties = await getAllProperties();

  return (
    <section className=" bg-white px-4 py-8 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Explore Properties
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Find your perfect place from our available properties.
            </p>
          </div>

          <p className="text-sm font-medium text-gray-600">
            <span className="text-[#1B9BFB]">{properties.length}</span>{" "}
            Properties Found
          </p>
        </div>

        {/* Properties Grid */}
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 text-center">
            <h2 className="text-xl font-semibold text-gray-800">
              No Properties Found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              There are currently no properties available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

const AllPropertiesPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner />
        </div>
      }
    >
      <AllPropertiesContent />
    </Suspense>
  );
};

export default AllPropertiesPage;
