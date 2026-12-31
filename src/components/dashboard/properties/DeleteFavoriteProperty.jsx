"use client";

import { deleteFavoriteProperty } from "@/lib/api/properties/action";
import { AlertDialog, Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { LuDelete } from "react-icons/lu";

export function DeleteFavoriteProperty({ propertyId, tenantId }) {
  const router = useRouter();

  const handleDeleteProperty = async () => {
    const resData = await deleteFavoriteProperty(propertyId, tenantId);

    if (resData.deletedCount > 0) {
      toast.success("Property removed from Favorites.");
      router.refresh();
    }
  };

  return (
    <AlertDialog>
      <Button
        type="button"
        aria-label="remove favorite property"
        className="flex size-8 items-center justify-center rounded-lg bg-[#fac9c6]  text-[#c10d00] transition-colors hover:bg-[#fa5246]  hover:text-[#1F2937]"
      >
        <LuDelete size={15} />
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-100">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Remove from Favorites?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body></AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button
                onClick={handleDeleteProperty}
                slot="close"
                variant="danger"
              >
                Remove
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
