"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { FiGrid } from "react-icons/fi";
import { LuCircleUser, LuSquarePlus, LuUsers } from "react-icons/lu";
import { FaRegAddressBook } from "react-icons/fa";
import { PiHouseLineBold } from "react-icons/pi";
import { MdFavoriteBorder } from "react-icons/md";
import { GrTransaction } from "react-icons/gr";

const MenuLinksContent = ({ user }) => {
  const pathname = usePathname();

  const ownerNavLink = [
    { icon: FiGrid, href: "/dashboard/owner", label: "Dashboard" },
    {
      icon: LuSquarePlus,
      href: "/dashboard/owner/add-property",
      label: "Add Property",
    },
    {
      icon: PiHouseLineBold,
      href: "/dashboard/owner/my-properties",
      label: "My Properties",
    },
    {
      icon: FaRegAddressBook,
      href: "/dashboard/owner/booking-requests",
      label: "Booking Requests",
    },
    {
      icon: LuCircleUser,
      href: "/dashboard/owner/profile",
      label: "Profile",
    },
  ];

  const tenantNavLinks = [
    {
      icon: FaRegAddressBook,
      href: "/dashboard/tenant/my-bookings",
      label: "My Bookings",
    },
    {
      icon: MdFavoriteBorder,
      href: "/dashboard/tenant/favorites",
      label: "Favorites",
    },
    {
      icon: LuCircleUser,
      href: "/dashboard/tenant/profile",
      label: "Profile",
    },
  ];

  const adminNavLinks = [
    { icon: LuUsers, href: "/dashboard/admin/all-users", label: "All Users" },
    {
      icon: PiHouseLineBold,
      href: "/dashboard/admin/all-properties",
      label: "All Properties",
    },
    {
      icon: FaRegAddressBook,
      href: "/dashboard/admin/all-bookings",
      label: "All Bookings",
    },
    {
      icon: GrTransaction,
      href: "/dashboard/admin/transactions",
      label: "Transactions",
    },
  ];

  const navLinksMap = {
    tenant: tenantNavLinks,
    owner: ownerNavLink,
    admin: adminNavLinks,
  };

  const navItems = navLinksMap[user?.role || "tenant"];

  const navContent = (
    <nav className="flex flex-col gap-1 mt-2">
      {navItems.map((item) => (
        <Link
          key={item.label}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${item.href === pathname ? " bg-[#1B9BFB] text-white " : "text-foreground hover:bg-default transition-colors"} `}
          href={item.href}
        >
          <item.icon className="size-5" />
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return navContent;
};

const MenuLinks = ({ user }) => {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <MenuLinksContent user={user}></MenuLinksContent>
    </Suspense>
  );
};

export default MenuLinks;
