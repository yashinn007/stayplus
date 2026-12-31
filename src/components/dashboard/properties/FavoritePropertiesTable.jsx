import { getFavoriteProperties } from "@/lib/api/properties/data";
import { getUser } from "@/lib/api/session";
import { Spinner, Table } from "@heroui/react";
import { FiEye } from "react-icons/fi";
import { Suspense } from "react";
import Link from "next/link";
import { DeleteFavoriteProperty } from "./DeleteFavoriteProperty";

// Format rent
const formatRent = (rent, rentType) => {
  const rentLabels = {
    daily: "/ day",
    weekly: "/ week",
    monthly: "/ month",
    yearly: "/ year",
  };

  return (
    <>
      <span className="font-semibold text-[#1F2937]">${rent}</span>
      <span className="ml-1 text-xs text-gray-400">
        {rentLabels[rentType?.toLowerCase()] || ""}
      </span>
    </>
  );
};

const FavoritesContent = async () => {
  const user = await getUser();

  const properties = await getFavoriteProperties(user?.id);
  const favoriteProperties = Array.isArray(properties) ? properties : [];

  return (
    <section className="min-h-screen bg-[#e2f0fa] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1F2937]">
              My Favorites
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage and view all your favorite properties.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#E8F5FF] px-4 py-2 text-sm font-semibold text-[#1B9BFB]">
              {favoriteProperties.length} Favorites
            </span>
          </div>
        </div>

        {/* Favorites Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {/* Table Header */}
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-base font-semibold text-[#1F2937]">
              Favorite Listings
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              View and manage your favorite property information.
            </p>
          </div>

          <Table>
            <Table.ScrollContainer>
              <Table.Content
                aria-label="Favorite properties table"
                className="min-w-187.5"
              >
                <Table.Header className="bg-[#F8FAFC]">
                  <Table.Column
                    isRowHeader
                    className="px-5 py-4 text-xs font-semibold text-gray-500"
                  >
                    TITLE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    TYPE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    LOCATION
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    PRICE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    BATHROOMS
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    BEDROOMS
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500 text-center">
                    ACTIONS
                  </Table.Column>
                </Table.Header>

                <Table.Body>
                  {favoriteProperties.length > 0 ? (
                    favoriteProperties.map((property) => (
                      <Table.Row
                        key={property._id?.$oid || property._id}
                        className="border-b border-gray-100 transition-colors hover:bg-[#F5F9FF]"
                      >
                        {/* Property Title */}
                        <Table.Cell className="px-5 py-4">
                          <p className="max-w-[200px] truncate text-sm font-semibold text-[#1F2937]">
                            {property.title}
                          </p>
                        </Table.Cell>

                        {/* Property Type */}
                        <Table.Cell className="px-5 py-4">
                          <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium capitalize text-gray-600">
                            {property.propertyType || "N/A"}
                          </span>
                        </Table.Cell>

                        {/* Location */}
                        <Table.Cell className="px-5 py-4">
                          <p className="max-w-[180px] truncate text-sm text-gray-600">
                            {property.location || "N/A"}
                          </p>
                        </Table.Cell>

                        {/* Price */}
                        <Table.Cell className="px-5 py-4 text-centers">
                          <p className="whitespace-nowrap text-sm">
                            {formatRent(property.rent, property.rentType)}
                          </p>
                        </Table.Cell>

                        {/* Bathrooms */}
                        <Table.Cell className="px-5 py-4 text-center">
                          <span className="text-sm text-gray-600">
                            {property.bathrooms || "N/A"}
                          </span>
                        </Table.Cell>

                        {/* Bedrooms */}
                        <Table.Cell className="px-5 py-4 text-center">
                          <span className="text-sm text-gray-600">
                            {property.bedrooms || "N/A"}
                          </span>
                        </Table.Cell>

                        {/* Actions */}
                        <Table.Cell className="px-5 py-4">
                          <div className="flex items-center justify-center gap-2">
                            {/* view propperty btn */}
                            <Link
                              href={`/all-properties/${property._id}`}
                              title="View property"
                              className="flex size-9 items-center justify-center rounded-lg bg-[#E8F5FF] text-[#1B9BFB] transition-colors hover:bg-[#D5EBFF]"
                            >
                              <FiEye size={17} />
                            </Link>
                            {/* delete propperty btn */}
                            <DeleteFavoriteProperty
                              propertyId={property._id}
                              tenantId={user?.id}
                            ></DeleteFavoriteProperty>
                          </div>
                        </Table.Cell>
                      </Table.Row>
                    ))
                  ) : (
                    <Table.Row>
                      <Table.Cell colSpan={7}>
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                          <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-[#E8F5FF]">
                            <FiEye className="text-2xl text-[#1B9BFB]" />
                          </div>

                          <h3 className="font-semibold text-[#1F2937]">
                            No favorite properties found
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            You have not added any properties to your favorites
                            yet.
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
              Showing {favoriteProperties.length} favorite properties
            </p>

            <p className="text-xs text-gray-400">
              Manage your favorite properties easily.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const FavoritePropertiesPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Spinner color="primary" />
        </div>
      }
    >
      <FavoritesContent />
    </Suspense>
  );
};

export default FavoritePropertiesPage;
