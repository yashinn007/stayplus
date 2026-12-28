"use client";

import { addProperty } from "@/lib/api/properties/action";
import { authClient } from "@/lib/auth-client";
import {
  Button,
  Checkbox,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  Spinner,
  TextArea,
  TextField,
} from "@heroui/react";
import toast from "react-hot-toast";
import { useRef, useState } from "react";
import { uploadImage } from "@/components/utils/UploadImage";

const AddPropertyPage = () => {
  const { data: session } = authClient.useSession();
  const owner = session?.user;
  const formRef = useRef(null);

  //upload image function
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setLoading(true);

      const uploadedUrl = await uploadImage(file);

      setImageUrl(uploadedUrl);

      //console.log("Uploaded Image URL:", uploadedUrl);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPropertyForm = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    data.amenities = formData.getAll("amenities");
    data.status = "pending";
    data.image = imageUrl;
    data.ownerId = owner?.id;
    data.ownerName = owner?.name;
    data.ownerEmail = owner?.email;

    const resData = await addProperty(data);

    if (resData.insertedId) {
      toast.success("Property added successfully.");
      formRef.current?.reset();
    } else {
      toast.error("Something wrong.");
    }
  };

  return (
    <div className=" bg-[#e2f0fa] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 ">
            Add New Property
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Fill in the details below to list your property for rent.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
          <Form
            ref={formRef}
            onSubmit={handleAddPropertyForm}
            className="flex flex-col gap-6"
          >
            {/* Basic Information */}
            <div>
              <div className="mb-5">
                <h2 className="text-lg font-semibold text-gray-900">
                  Property Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Provide the basic information about your property.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Property Title */}
                <TextField name="title" isRequired className="w-full">
                  <Label>Property Title</Label>
                  <Input
                    placeholder="e.g. Luxury Apartment in Dhaka"
                    className="h-11"
                  />
                </TextField>

                {/* Location */}
                <TextField name="location" isRequired className="w-full">
                  <Label>Location</Label>
                  <Input
                    placeholder="e.g. Khulna, Bangladesh"
                    className="h-11"
                  />
                </TextField>

                {/* Property Type */}
                <Select name="propertyType" isRequired className="w-full">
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

                      <ListBox.Item id="commercial" textValue="Commercial">
                        Commercial
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>

                {/* Rent Type */}
                <Select name="rentType" isRequired className="w-full">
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
                <TextField name="rent" isRequired className="w-full">
                  <Label>Rent</Label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="e.g. 15000"
                    className="h-11"
                  />
                </TextField>

                {/* Property Size */}
                <TextField name="propertySize" className="w-full">
                  <Label>Property Size (sqft)</Label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="e.g. 1200"
                    className="h-11"
                  />
                </TextField>

                {/* Bedrooms */}
                <TextField name="bedrooms" className="w-full">
                  <Label>Bedrooms</Label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="e.g. 2"
                    className="h-11"
                  />
                </TextField>

                {/* Bathrooms */}
                <TextField name="bathrooms" className="w-full">
                  <Label>Bathrooms</Label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="e.g. 2"
                    className="h-11"
                  />
                </TextField>

                {/* Extra Features */}
                <TextField name="extraFeatures" className="w-full">
                  <Label>Extra Features</Label>
                  <Input
                    placeholder="Balcony, Pet Friendly, Rooftop, CCTV"
                    className="h-11"
                  />
                </TextField>

                {/* Image */}
                {/* <TextField name="image" className="w-full">
                  <Label>Image</Label>
                  <Input
                    type="url"
                    placeholder="Paste image URL"
                    className="h-11"
                  />
                </TextField> */}
                <div className="flex flex-col gap-1">
                  <Label>Image</Label>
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
              <TextField name="description" className="w-full">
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
            <div className="flex w-full flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
              <Button
                type="reset"
                className="h-11 border border-gray-200 bg-white px-6 font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
              >
                Reset Form
              </Button>

              <Button
                type="submit"
                className="h-11 bg-[#1B9BFB] px-8 font-semibold text-white shadow-sm transition hover:bg-[#0787E8] rounded-xl"
              >
                Add Property
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default AddPropertyPage;
