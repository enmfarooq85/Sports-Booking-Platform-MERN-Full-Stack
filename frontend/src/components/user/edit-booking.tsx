import { useFormik } from "formik";
import { Check, Clock3, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import Select from "@/components/select";

import type { Booking } from "@/types/user/booking";

import { handleAxiosError } from "@/api/axios/axios-error";
import { useUserUpdateBooking } from "@/api/mutations/user/booking";

type BookingStatus = "pending" | "cancelled";

export default function EditBookingDrawer({
  open,
  setOpen,
  booking,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  booking: Booking | null;
}) {
  const bookingStatuses: BookingStatus[] = ["pending", "cancelled"];
  const updateBookingMutation = useUserUpdateBooking();

  const { values, touched, errors, handleSubmit, setFieldValue, resetForm } =
    useFormik<{
      status: BookingStatus;
    }>({
      enableReinitialize: true,

      initialValues: {
        status: booking?.status === "cancelled" ? "cancelled" : "pending",
      },

      onSubmit: (values) => {
        if (!booking?._id) return;

        updateBookingMutation.mutate(
          {
            bookingId: booking._id,
            data: {
              status: values.status,
            },
          },
          {
            onSuccess: (data) => {
              toast.success(
                data.message || "Booking status updated successfully."
              );

              resetForm();
              setOpen(false);
            },

            onError: (error) => {
              handleAxiosError(error);
            },
          }
        );
      },
    });

  if (!booking) return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-xl"
      >
        {/* HEADER */}
        <SheetHeader className="shrink-0 border-b border-black/10 px-6 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-[#c8f451]">
              <Clock3 className="h-4 w-4" />
            </div>

            <div>
              <SheetTitle className="text-lg font-bold tracking-tight text-black">
                Update Booking
              </SheetTitle>

              <SheetDescription className="mt-1 text-xs text-black/40">
                Update the status of your booking.
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          {/* CONTENT */}
          <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">
            <div className="space-y-6">
              {/* BOOKING INFO */}
              <div className="rounded-2xl bg-white p-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-black/35 uppercase">
                    Booking
                  </p>

                  <h2 className="mt-2 text-lg font-bold text-black">
                    {booking.venue?.name || "Venue"}
                  </h2>

                  <p className="mt-1 text-xs text-black/35">
                    ID: {booking._id}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-black/35">Date</p>

                    <p className="mt-1 text-sm font-medium text-black">
                      {new Date(booking.bookingDate).toLocaleDateString(
                        "en-US",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-black/35">Time</p>

                    <p className="mt-1 text-sm font-medium text-black">
                      {booking.startTime} - {booking.endTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* STATUS */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-bold text-black">
                    Booking Status
                  </h3>

                  <p className="mt-1 text-xs text-black/40">
                    Select the new status for this booking.
                  </p>
                </div>

                <div className="rounded-xl border border-black/10 bg-white p-4">
                  <Select
                    id="status"
                    label="Status"
                    placeholder="Select booking status"
                    value={values.status}
                    options={bookingStatuses}
                    onChange={(value) =>
                      setFieldValue("status", value as BookingStatus)
                    }
                    touched={touched.status}
                    error={errors.status}
                  />
                </div>
              </div>

              {/* CURRENT STATUS */}
              <div className="rounded-xl border border-black/10 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-black/40">Current status</p>

                    <p className="mt-1 text-sm font-semibold text-black capitalize">
                      {booking.status || "Pending"}
                    </p>
                  </div>

                  <StatusBadge status={booking.status} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-cream shrink-0 border-t border-black/10 px-6 py-4 sm:px-7">
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={updateBookingMutation.isPending}
                onClick={() => setOpen(false)}
                className="h-11 rounded-xl border-black/10 bg-transparent px-5 font-semibold text-black shadow-none hover:bg-black/5"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="h-11 rounded-xl bg-black px-6 font-semibold text-[#c8f451] shadow-none hover:bg-black/85"
              >
                {updateBookingMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Update Status
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}

function StatusBadge({ status }: { status: Booking["status"] }) {
  const normalizedStatus = status || "pending";

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        normalizedStatus === "confirmed"
          ? "bg-[#c8f451] text-black"
          : normalizedStatus === "cancelled"
            ? "bg-red-50 text-red-500"
            : normalizedStatus === "completed"
              ? "bg-black text-white"
              : normalizedStatus === "expired"
                ? "bg-black/5 text-black/40"
                : "bg-black/5 text-black/60"
      }`}
    >
      {normalizedStatus}
    </span>
  );
}
