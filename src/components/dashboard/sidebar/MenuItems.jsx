import { House } from "@gravity-ui/icons";
import Image from "next/image";
import Link from "next/link";

import logo from "@/assets/logo.png";
import { Avatar } from "@heroui/react";
import { getUser } from "@/lib/api/session";
import LogoutButton from "./LogoutButton";
import MenuLinks from "./MenuLinks";

const MenuItems = async () => {
  const user = await getUser();

  return (
    <div className="flex flex-col justify-between h-full ">
      {/* website logo */}
      <div className="flex items-center">
        <Image
          src={logo}
          alt="Logo"
          height={300}
          width={300}
          loading="eager"
          className="w-10 md:w-16 h-auto"
        ></Image>
        <h1 className="font-bold text-xl md:text-xl text-black/70">StayPlus</h1>
      </div>
      {/* User avatar */}
      <div className="flex items-center gap-2 pl-3 border-y py-4 my-2">
        <Avatar size="sm">
          {user?.image ? (
            <Image
              src={user?.image}
              alt={user?.name}
              width={100}
              height={100}
              className="rounded-full object-cover"
              loading="eager"
            />
          ) : (
            <Avatar.Fallback>{user?.name?.[0]}</Avatar.Fallback>
          )}
        </Avatar>
        <div className="flex flex-col gap-0">
          <p className="text-sm leading-5 font-medium">{user?.name}</p>
          <p className="text-xs leading-none text-muted">{user?.role}</p>
        </div>
      </div>
      {/* menu */}
      <div className="flex-1">
        <MenuLinks user={user}></MenuLinks>
      </div>
      {/* bottom menu */}
      <div className="border-t pt-2 my-2 ">
        <Link
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default font-medium"
          href={"/"}
        >
          <House className="size-5" />
          Back To Home
        </Link>
        <LogoutButton></LogoutButton>
      </div>
    </div>
  );
};

export default MenuItems;
