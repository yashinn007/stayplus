"use client";

import { uploadImage } from "@/components/utils/UploadImage";
import { updateProperty } from "@/lib/api/properties/action";
import {
  Button,
  Checkbox,
  Form,
  Input,
  Label,
  ListBox,
  Modal,
  Surface,
  TextArea,
  TextField,
  useOverlayState,
  Select,
  FieldError,
  Spinner,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

import { FiEdit2 } from "react-icons/fi";

export function UpdateModal({ property }) {
  const state = useOverlayState();
  const router = useRouter();

  // upload image function
  const [imageUrl, setImageUrl] = useState(property?.image);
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

  const handleUpdatePropertyForm = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    data.amenities = formData.getAll("amenities");
    data.image = imageUrl;

    const resData = await updateProperty(property?._id, data);

    if (resData.modifiedCount > 0) {
      toast.success("Property information updated.");
    }
    state.close();
    router.refresh();
  };

  return (
    <Modal state={state}>
      <Button
        type="button"
        aria-label="Edit property"
        className="flex size-8 items-center justify-center rounded-lg bg-[#E8F5FF] text-[#1B9BFB] transition-colors hover:bg-[#1B9BFB] hover:text-white"
      >
        <FiEdit2 size={15} />
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="md:max-w-5xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Update Property Information</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <Form
                  onSubmit={handleUpdatePropertyForm}
                  className="flex flex-col gap-6"
                >
                  {/* Basic Information */}
                  <div>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {/* Property Title */}
                      <TextField
                        name="title"
                        isRequired
                        className="w-full"
                        defaultValue={property?.title}
                      >
                        <Label>Property Title</Label>
                        <Input
                          placeholder="e.g. Luxury Apartment in Dhaka"
                          className="h-11"
                        />
                      </TextField>

                      {/* Location */}
                      <TextField
                        name="location"
                        isRequired
                        className="w-full"
                        defaultValue={property?.location}
                      >
                        <Label>Location</Label>
                        <Input
                          placeholder="e.g. Khulna, Bangladesh"
                          className="h-11"
                        />
                      </TextField>

                      {/* Property Type */}
                      <Select
                        name="propertyType"
                        isRequired
                        className="w-full"
                        defaultValue={property?.propertyType}
                      >
                        <Label>Property Type</Label>

                        <Select.Trigger className="h-11">
                          <Select.Value placeholder="Select Property Type" />
                          <Select.Indicator />
                        </Select.Trigger>

                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="apartment" textValue="Apartment">
                              Apartment
                              <ListBox.ItemIndicator />
                            </ListBox.Item>

                            <ListBox.Item id="house" textValue="House">
                              House
                              <ListBox.ItemIndicator />
                            </ListBox.Item>

                            <ListBox.Item id="villa" textValue="Villa">
                              Villa
                              <ListBox.ItemIndicator />
                            </ListBox.Item>

                            <ListBox.Item id="studio" textValue="Studio">
                              Studio
                              <ListBox.ItemIndicator />
                            </ListBox.Item>

                            <ListBox.Item
                              id="commercial"
                              textValue="Commercial"
                            >
                              Commercial
                              <ListBox.ItemIndicator />
                            </ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>

                      {/* Rent Type */}
                      <Select
                        name="rentType"
                        isRequired
                        className="w-full"
                        defaultValue={property?.rentType}
                      >
                        <Label>Rent Type</Label>

                        <Select.Trigger className="h-11">
                          <Select.Value placeholder="Select Rent Type" />
                          <Select.Indicator />
                        </Select.Trigger>

                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="monthly" textValue="Monthly">
                              Monthly
                              <ListBox.ItemIndicator />
                            </ListBox.Item>

                            <ListBox.Item id="weekly" textValue="Weekly">
                              Weekly
                              <ListBox.ItemIndicator />
                            </ListBox.Item>

                            <ListBox.Item id="daily" textValue="Daily">
                              Daily
                              <ListBox.ItemIndicator />
                            </ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>

                      {/* Rent */}
                      <TextField
                        name="rent"
                        isRequired
                        className="w-full"
                        defaultValue={property?.rent}
                      >
                        <Label>Rent</Label>
                        <Input
                          type="number"
                          min="0"
                          placeholder="e.g. 15000"
                          className="h-11"
                        />
                      </TextField>

                      {/* Property Size */}
                      <TextField
                        name="propertySize"
                        className="w-full"
                        defaultValue={property?.propertySize}
                      >
                        <Label>Property Size (sqft)</Label>
                        <Input
                          type="number"
                          min="0"
                          placeholder="e.g. 1200"
                          className="h-11"
                        />
                      </TextField>

                      {/* Bedrooms */}
                      <TextField
                        name="bedrooms"
                        className="w-full"
                        defaultValue={property?.bedrooms}
                      >
                        <Label>Bedrooms</Label>
                        <Input
                          type="number"
                          min="0"
                          placeholder="e.g. 2"
                          className="h-11"
                        />
                      </TextField>

                      {/* Bathrooms */}
                      <TextField
                        name="bathrooms"
                        className="w-full"
                        defaultValue={property?.bathrooms}
                      >
                        <Label>Bathrooms</Label>
                        <Input
                          type="number"
                          min="0"
                          placeholder="e.g. 2"
                          className="h-11"
                        />
                      </TextField>

                      {/* Extra Features */}
                      <TextField
                        name="extraFeatures"
                        className="w-full"
                        defaultValue={property?.extraFeatures}
                      >
                        <Label>Extra Features</Label>
                        <Input
                          placeholder="Balcony, Pet Friendly, Rooftop, CCTV"
                          className="h-11"
                        />
                      </TextField>

                      {/* Image */}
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
                    </div>
                  </div>

                  {/* Description */}
                  <div className="w-full">
                    <TextField
                      name="description"
                      className="w-full"
                      defaultValue={property?.description}
                    >
                      <Label>Property Description</Label>
                      <TextArea
                        placeholder="Write detailed information about your property..."
                        rows={5}
                        className="min-h-32 resize-y"
                      />
                    </TextField>
                  </div>

                  {/* Amenities */}
                  <div className="w-full border-t border-gray-100 pt-6">
                    <div className="mb-4">
                      <h2 className="text-lg font-semibold text-gray-900">
                        Amenities & Facilities
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Select all facilities available in your property.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
                      {[
                        "WiFi",
                        "Parking",
                        "Air Conditioning",
                        "Lift",
                        "Security",
                        "Generator",
                        "Gym",
                        "Swimming Pool",
                      ].map((amenity) => (
                        <Checkbox
                          key={amenity}
                          name="amenities"
                          value={amenity}
                          defaultSelected={property?.amenities?.includes(
                            amenity,
                          )}
                          className="text-sm"
                        >
                          <Checkbox.Content>
                            <Checkbox.Control>
                              <Checkbox.Indicator />
                            </Checkbox.Control>
                            {amenity}
                          </Checkbox.Content>
                        </Checkbox>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex w-full  gap-3 border-t border-gray-100 pt-6 flex-row justify-end">
                    <Button
                      type="reset"
                      className="h-11 border border-gray-200 bg-white px-3 sm:px-6 font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
                    >
                      Reset Form
                    </Button>

                    <Button
                      type="submit"
                      className="h-11 bg-[#1B9BFB] px-4 sm:px-8 font-semibold text-white shadow-sm transition hover:bg-[#0787E8] rounded-xl"
                    >
                      Update Property
                    </Button>
                  </div>
                </Form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
