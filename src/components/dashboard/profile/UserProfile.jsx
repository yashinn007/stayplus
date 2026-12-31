import { getUser } from "@/lib/api/session";
import { Avatar, Card, Spinner } from "@heroui/react";
import { Suspense } from "react";
import { FiUser, FiMail, FiShield, FiCalendar } from "react-icons/fi";
import UpdateProfileModal from "./UpdateProfileModal";
import Image from "next/image";

const UserProfileContent = async () => {
  const user = await getUser();
  const profileInfo = [
    {
      label: "Full Name",
      value: user.name,
      icon: FiUser,
    },
    {
      label: "Email Address",
      value: user.email,
      icon: FiMail,
    },
    {
      label: "Role",
      value: user.role || "User",
      icon: FiShield,
    },
    {
      label: "Member Since",
      value: new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      icon: FiCalendar,
    },
  ];

  return (
    <div className="min-h-screen bg-[#e2f0fa] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Card className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {/* Gradient Banner */}
          <div className="h-17 bg-linear-to-r from-[#1B9BFB] to-[#FFD33E] md:h-26 flex  flex-row-reverse pt-2 pr-2">
            <UpdateProfileModal user={user}></UpdateProfileModal>
          </div>
          {/* Profile Header */}
          <div className="relative px-5 pb-8 text-center">
            <div className="-mt-14 flex justify-center">
              <Avatar className="size-28 shrink-0 border-4 border-white shadow-md">
                {user?.image ? (
                  <Image
                    src={user?.image}
                    alt={user?.name}
                    width={200}
                    height={200}
                    className="rounded-sm object-cover"
                    loading="eager"
                  />
                ) : (
                  <Avatar.Fallback>{user?.name?.[0]}</Avatar.Fallback>
                )}
              </Avatar>
            </div>

            <h1 className="mt-4 text-2xl font-bold text-gray-900">
              {user.name}
            </h1>

            <span className="mt-2 inline-block rounded-full bg-gray-900 px-4 py-1 text-xs font-medium capitalize text-white">
              {user.role || "User"}
            </span>
          </div>

          {/* Profile Information */}
          <Card.Content className="px-5 pb-7 md:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profileInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex min-h-20 items-center gap-4 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-sm transition-all duration-200 hover:border-indigo-200 hover:shadow-md"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-[#1B9BFB]">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm text-gray-400">{item.label}</p>

                      <p className="mt-1 break-all text-sm font-semibold capitalize text-gray-800">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
};

const UserProfile = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center ">
          <Spinner color="primary" />
        </div>
      }
    >
      <UserProfileContent />
    </Suspense>
  );
};

export default UserProfile;
