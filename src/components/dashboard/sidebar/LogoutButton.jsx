"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Label } from "@heroui/react";
import { ArrowRightFromSquare } from "@gravity-ui/icons";
import toast from "react-hot-toast";

const LogoutButton = () => {
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast("Successfully signed out", {
            style: {
              background: "#FEF08A",
              color: "#713F12",
            },
          });

          router.push("/");
          router.refresh();
        },
      },
    });
  };

  return (
    <div
      onClick={handleSignOut}
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
    >
      <ArrowRightFromSquare className="size-5 text-danger" />
      <Label className="text-danger">Log Out</Label>
    </div>
  );
};

export default LogoutButton;
