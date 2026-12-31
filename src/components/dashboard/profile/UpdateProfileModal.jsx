"use client";
import { uploadImage } from "@/components/utils/UploadImage";
import { authClient } from "@/lib/auth-client";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  Modal,
  Spinner,
  Surface,
  TextField,
  useOverlayState,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegEdit } from "react-icons/fa";

const UpdateProfileModal = ({ user }) => {
  const modalState = useOverlayState();
  const router = useRouter();

  //upload image function
  const [imageUrl, setImageUrl] = useState(user?.image);
  const [loading, setLoading] = useState(false);
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setLoading(true);

      const uploadedUrl = await uploadImage(file);

      setImageUrl(uploadedUrl);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handelModalSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;

    //update user from better-auth docs
    const { data, error } = await authClient.updateUser({
      image: imageUrl,
      name: name,
    });

    if (error) {
      toast.error(error.message || "Profile update failed");
      return;
    }

    if (data?.status) {
      toast.success("Profile updated successfully");
      e.target.reset();
      modalState.setOpen(false);
      router.refresh();
    }
  };

  return (
    <Modal state={modalState}>
      <Button className="px-7 py-3 rounded-xl bg-[#1B9BFB]">
        <FaRegEdit /> Edit
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Update Profile</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-1 md:p-3 lg:p-6">
              <Surface variant="default">
                <Form
                  onSubmit={handelModalSubmit}
                  className="flex flex-col gap-4"
                  render={(props) => <form {...props} />}
                >
                  {/* enter patiant name */}
                  <TextField
                    defaultValue={user?.name ?? ""}
                    isRequired
                    className="w-full"
                    name="name"
                    type="text"
                    variant="secondary"
                    validate={(value) =>
                      value.trim() ? null : "Name is required."
                    }
                  >
                    <Label>Change Name</Label>
                    <Input placeholder="Enter here name" />
                    <FieldError />
                  </TextField>

                  {/* image */}
                  <div className="flex flex-col gap-1">
                    <Label>Change Image</Label>
                    <div className="relative">
                      <Input
                        className="w-full"
                        id="image"
                        name="image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                      />
                      {loading && (
                        <Spinner
                          size="sm"
                          className="absolute right-3 top-1/2 -translate-y-1/2"
                        />
                      )}
                    </div>
                    <FieldError />
                  </div>

                  <Modal.Footer>
                    <Button
                      slot="close"
                      variant="secondary"
                      className="rounded-xl"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#1B9BFB] text-white rounded-xl"
                    >
                      Confirm Edit
                    </Button>
                  </Modal.Footer>
                </Form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default UpdateProfileModal;
