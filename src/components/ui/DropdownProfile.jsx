import { authClient } from "@/lib/auth-client";
import { ArrowRightFromSquare } from "@gravity-ui/icons";
import { Avatar, Dropdown, Label } from "@heroui/react";
import Image from "next/image";
import { redirect } from "next/navigation";
import toast from "react-hot-toast";

export function DropdownProfile({ user }) {
  const handelSignOut = async () => {
    await authClient.signOut();

    // Trigger a yellow sign-out notification
    toast("Successfully signed out", {
      style: {
        background: "#FEF08A",
        color: "#713F12",
      },
    });
    redirect("/");
  };
  return (
    <Dropdown>
      <Dropdown.Trigger className="rounded-full">
        {/* <Avatar className=" " quality={60}>
          <Avatar.Image
            alt={user?.name}
            src={user?.image}
            className="size-full object-cover"
          />
          <Avatar.Fallback delayMs={600}>{user?.name[0]}</Avatar.Fallback>
        </Avatar> */}
        <Avatar className="size-10">
          {user?.image ? (
            <Image
              src={user?.image}
              alt={user?.name}
              width={100}
              height={100}
              quality={160}
              className="rounded-full object-cover"
              loading="eager"
            />
          ) : (
            <Avatar.Fallback>{user?.name?.[0]}</Avatar.Fallback>
          )}
        </Avatar>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <div className="px-3 pt-3 pb-1">
          <div className="flex items-center gap-2">
            <Avatar size="sm">
              {user?.image ? (
                <Image
                  src={user?.image}
                  alt={user?.name}
                  width={100}
                  height={100}
                  quality={160}
                  className="rounded-full object-cover"
                  loading="eager"
                />
              ) : (
                <Avatar.Fallback>{user?.name?.[0]}</Avatar.Fallback>
              )}
            </Avatar>
            <div className="flex flex-col gap-0">
              <p className="text-sm leading-5 font-medium">{user?.name}</p>
              <p className="text-xs leading-none text-muted">{user?.email}</p>
            </div>
          </div>
        </div>
        <Dropdown.Menu>
          <Dropdown.Item id="logout" textValue="Logout" variant="danger">
            <div
              onClick={handelSignOut}
              className="flex w-full items-center justify-between gap-2"
            >
              <Label>Log Out</Label>
              <ArrowRightFromSquare className="size-3.5 text-danger" />
            </div>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
