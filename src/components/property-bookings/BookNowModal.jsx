"use client";

import { submitBooking } from "@/lib/api/bookings/action";
import {
  Button,
  Calendar,
  DateField,
  DatePicker,
  Form,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
} from "@heroui/react";
import toast from "react-hot-toast";
import { FiArrowUpRight } from "react-icons/fi";

export function BookNowModal({ id, user, propertyData }) {
  const { _id, title, location, rent, ownerName, ownerEmail, rentType } =
    propertyData;
  const state = useOverlayState();

  if (!user) {
    redirect(`/login?callbackUrl=/all-properties/${id}`);
  }

  if (user.role !== "tenant") {
    return (
      <Modal state={state}>
        <Button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B9BFB] px-4 py-5.5 text-sm font-bold text-white shadow-md shadow-blue-100 transition hover:bg-[#1681d3]">
          Book Now <FiArrowUpRight />
        </Button>
        <Modal.Backdrop>
          <Modal.Container placement="auto">
            <Modal.Dialog className="md:max-w-3xl">
              <Modal.CloseTrigger />
              <Modal.Body className="p-6">
                <Surface variant="default">
                  <div className="flex flex-col justify-center items-center min-h-[40vh] text-center">
                    <p className="text-2xl font-semibold">
                      Only Tenant can Book the property.
                    </p>
                    <p className="text-md text-gray-600 mt-2">
                      Please login with a Tenant account.
                    </p>
                  </div>
                </Surface>
              </Modal.Body>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    );
  }

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.ownerName = ownerName;
    data.ownerEmail = ownerEmail;
    data.price = rent;
    data.rentType = rentType;
    data.propertyTitle = title;
    data.propertyLocation = location;
    data.propertyId = _id;

    //connect with stripe
    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      if (result?.url) {
        window.location.href = result.url;
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }

    //state.close();
  };

  return (
    <Modal state={state}>
      <Button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B9BFB] px-4 py-5.5 text-sm font-bold text-white shadow-md shadow-blue-100 transition hover:bg-[#1681d3]">
        Book Now <FiArrowUpRight />
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="md:max-w-3xl">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading className="text-center">
                Book Property
              </Modal.Heading>
              <p className="text-sm leading-5 text-muted text-center">
                Fill the input fields for book the property.
              </p>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <Form
                  className="flex flex-col gap-4"
                  id="contact-form"
                  onSubmit={handleConfirmBooking}
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <TextField
                      className="w-full"
                      name="tenantName"
                      type="text"
                      variant="secondary"
                      value={user?.name}
                    >
                      <Label>Name</Label>
                      <Input placeholder="Enter your name" />
                    </TextField>
                    <TextField
                      className="w-full"
                      name="tenantEmail"
                      type="email"
                      variant="secondary"
                      value={user?.email}
                    >
                      <Label>Email</Label>
                      <Input placeholder="Enter your email" />
                    </TextField>
                    <TextField
                      className="w-full"
                      name="tenantPhone"
                      type="tel"
                      variant="secondary"
                    >
                      <Label>Phone</Label>
                      <Input placeholder="Enter your phone number" />
                    </TextField>
                    {/* date */}
                    <DatePicker
                      isRequired
                      className="w-full"
                      name="bookingDate"
                    >
                      <Label>Date</Label>
                      <DateField.Group fullWidth>
                        <DateField.Input>
                          {(segment) => <DateField.Segment segment={segment} />}
                        </DateField.Input>
                        <DateField.Suffix>
                          <DatePicker.Trigger>
                            <DatePicker.TriggerIndicator />
                          </DatePicker.Trigger>
                        </DateField.Suffix>
                      </DateField.Group>
                      <DatePicker.Popover>
                        <Calendar aria-label="Event date">
                          <Calendar.Header>
                            <Calendar.YearPickerTrigger>
                              <Calendar.YearPickerTriggerHeading />
                              <Calendar.YearPickerTriggerIndicator />
                            </Calendar.YearPickerTrigger>
                            <Calendar.NavButton slot="previous" />
                            <Calendar.NavButton slot="next" />
                          </Calendar.Header>
                          <Calendar.Grid>
                            <Calendar.GridHeader>
                              {(day) => (
                                <Calendar.HeaderCell>{day}</Calendar.HeaderCell>
                              )}
                            </Calendar.GridHeader>
                            <Calendar.GridBody>
                              {(date) => <Calendar.Cell date={date} />}
                            </Calendar.GridBody>
                          </Calendar.Grid>
                          <Calendar.YearPickerGrid>
                            <Calendar.YearPickerGridBody>
                              {({ year }) => (
                                <Calendar.YearPickerCell year={year} />
                              )}
                            </Calendar.YearPickerGridBody>
                          </Calendar.YearPickerGrid>
                        </Calendar>
                      </DatePicker.Popover>
                    </DatePicker>
                  </div>
                  {/* Submit Button */}
                  <div className="flex w-full  gap-3 border-t border-gray-100 pt-6 flex-row justify-end">
                    <Button
                      slot="close"
                      className="h-11 border border-gray-200 bg-white px-3 sm:px-6 font-medium text-gray-700 hover:bg-gray-50 rounded-xl"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="h-11 bg-[#1B9BFB] px-4 sm:px-8 font-semibold text-white shadow-sm transition hover:bg-[#0787E8] rounded-xl"
                    >
                      Confirm Booking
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
