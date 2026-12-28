"use client";

import { deleteProperty } from "@/lib/api/properties/action";
import { AlertDialog, Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { LuDelete } from "react-icons/lu";

export function DeletePropertyAlert({ id }) {
  const router = useRouter();

  const handleDeleteProperty = async () => {
    const resData = await deleteProperty(id);

    if (resData.deletedCount > 0) {
      toast.error("Property deleted!");
      router.refresh();
    }
  };

  return (
    <AlertDialog>
      <Button
        type="button"
        aria-label="Delete property"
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
              <AlertDialog.Heading>Delete permanently?</AlertDialog.Heading>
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
                Delete
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
