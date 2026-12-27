//
import { getOwnerProperties } from "@/lib/api/properties/data";
import { getUser } from "@/lib/api/session";
import { Spinner, Table } from "@heroui/react";
import { FiEdit2, FiEye } from "react-icons/fi";
import { Suspense } from "react";
import { UpdateModal } from "@/components/dashboard/properties/UpdateModal";

// Status styles
const getStatusStyles = (status) => {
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

// Format rent
const formatRent = (rent, rentType) => {
  const amount = rent;

  const rentLabels = {
    daily: "/ day",
    weekly: "/ week",
    monthly: "/ month",
    yearly: "/ year",
  };

  return (
    <>
      <span className="font-semibold text-[#1F2937]">${amount}</span>
      <span className="ml-1 text-xs text-gray-400">
        {rentLabels[rentType?.toLowerCase()] || ""}
      </span>
    </>
  );
};

const MyPropertiesContent = async () => {
  const user = await getUser();

  const properties = await getOwnerProperties(user?.id);

  // Handle both array and object API responses
  // const properties = Array.isArray(result)
  //   ? result
  //   : (result?.data ?? result?.properties ?? []);

  return (
    <section className="min-h-screen bg-[#e2f0fa] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1F2937]">
              My Properties
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage and track all your listed properties.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#E8F5FF] px-4 py-2 text-sm font-semibold text-[#1B9BFB]">
              {properties.length} Properties
            </span>
          </div>
        </div>

        {/* Properties Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-base font-semibold text-[#1F2937]">
              Property Listings
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              View and manage your property information.
            </p>
          </div>

          <Table>
            <Table.ScrollContainer>
              <Table.Content
                aria-label="My properties table"
                className="min-w-[750px]"
              >
                <Table.Header className="bg-[#F8FAFC]">
                  <Table.Column
                    isRowHeader
                    className="px-5 py-4 text-xs font-semibold text-gray-500"
                  >
                    TITLE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    LOCATION
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    RENT
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    TYPE
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500">
                    STATUS
                  </Table.Column>

                  <Table.Column className="px-5 py-4 text-xs font-semibold text-gray-500 text-center">
                    ACTIONS
                  </Table.Column>
                </Table.Header>

                <Table.Body>
                  {properties.length > 0 ? (
                    properties.map((property) => (
                      <Table.Row
                        key={property._id}
                        className="border-b border-gray-100 transition-colors hover:bg-[#F5F9FF]"
                      >
                        {/* Property Title */}
                        <Table.Cell className="px-5 py-4">
                          <p className="max-w-[190px] truncate text-sm font-semibold text-[#1F2937]">
                            {property.title}
                          </p>
                        </Table.Cell>

                        {/* Location */}
                        <Table.Cell className="px-5 py-4">
                          <p className="max-w-[180px] truncate text-sm text-gray-600">
                            {property.location || "N/A"}
                          </p>
                        </Table.Cell>

                        {/* Rent */}
                        <Table.Cell className="px-5 py-4">
                          <p className="whitespace-nowrap text-sm">
                            {formatRent(property.rent, property.rentType)}
                          </p>
                        </Table.Cell>

                        {/* Property Type */}
                        <Table.Cell className="px-5 py-4">
                          <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium capitalize text-gray-600">
                            {property.propertyType}
                          </span>
                        </Table.Cell>

                        {/* Status */}
                        <Table.Cell className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${getStatusStyles(property.status)}`}
                          >
                            {property.status}
                          </span>
                        </Table.Cell>

                        {/* Actions */}
                        <Table.Cell className="px-5 py-4">
                          <div className="flex items-center justify-center gap-2">
                            {/* Edit Button */}

                            <UpdateModal property={property}></UpdateModal>

                            {/* delete button Button */}
                            <button
                              type="button"
                              aria-label="View property"
                              className="flex size-8 items-center justify-center rounded-lg bg-[#FFF8DB] text-[#C18B00] transition-colors hover:bg-[#FFD33E] hover:text-[#1F2937]"
                            >
                              <FiEye size={15} />
                            </button>
                          </div>
                        </Table.Cell>
                      </Table.Row>
                    ))
                  ) : (
                    <Table.Row>
                      <Table.Cell colSpan={6}>
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                          <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-[#E8F5FF]">
                            <FiEye className="text-2xl text-[#1B9BFB]" />
                          </div>

                          <h3 className="font-semibold text-[#1F2937]">
                            No properties found
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            You have not listed any properties yet.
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
              Showing {properties.length} properties
            </p>

            <p className="text-xs text-gray-400">
              Manage your property listings easily.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const MyPropertiesPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center ">
          <Spinner color="primary" />
        </div>
      }
    >
      <MyPropertiesContent />
    </Suspense>
  );
};

export default MyPropertiesPage;
