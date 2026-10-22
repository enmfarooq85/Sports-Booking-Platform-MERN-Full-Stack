import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Mail,
  MapPin,
  Tag,
  User,
  XCircle,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Separator } from "@/components/ui/separator";

import type { Booking } from "@/types/user/booking";

export default function ViewBookingDrawer({
  booking,
  open,
  setOpen,
}: {
  booking: Booking | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  if (!booking) return null;

  const formattedBookingDate = new Date(booking.bookingDate).toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedCreatedAt = new Date(booking.createdAt).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedExpiresAt = new Date(booking.expiresAt).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedStartTime = formatTime(booking.startTime);
  const formattedEndTime = formatTime(booking.endTime);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-xl"
      >
        {/* ============================================================
            HEADER
        ============================================================ */}

        <SheetHeader className="bg-cream border-b border-black/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c8f451] text-black">
              <CalendarDays className="h-4 w-4" />
            </div>

            <div>
              <SheetTitle className="text-lg font-semibold text-black">
                Booking Details
              </SheetTitle>

              <SheetDescription className="mt-0.5 text-xs text-black/40">
                Complete information about this booking
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* ============================================================
            CONTENT
        ============================================================ */}

        <div className="h-[calc(100vh-100px)] overflow-y-auto">
          <div className="space-y-6 p-6">
            {/* ========================================================
                BOOKING STATUS
            ======================================================== */}

            <div className="rounded-2xl bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-black/35 uppercase">
                    Booking ID
                  </p>

                  <p className="mt-2 max-w-65 truncate text-sm font-semibold text-black">
                    {booking._id}
                  </p>
                </div>

                <BookingStatusBadge status={booking.status} />
              </div>

              <Separator className="my-5 bg-black/10" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-black/40">Booking date</p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {formattedBookingDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-black/40">Duration</p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {booking.duration}{" "}
                    {booking.duration === 1 ? "hour" : "hours"}
                  </p>
                </div>
              </div>
            </div>

            {/* ========================================================
                VENUE
            ======================================================== */}

            <section>
              <Section title="Venue" icon={Building2}>
                <div className="rounded-2xl bg-white p-4">
                  <div className="flex gap-4">
                    {/* Venue Image */}

                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f3f1e9]">
                      {booking.venue?.images?.length > 0 ? (
                        <img
                          src={booking.venue.images[0]?.url}
                          alt={booking.venue.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Building2 className="h-6 w-6 text-black/20" />
                        </div>
                      )}
                    </div>

                    {/* Venue Info */}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-black">
                            {booking.venue?.name || "Venue unavailable"}
                          </h3>

                          <p className="mt-1 text-xs text-black/40">
                            {booking.venue?.category || "Sports venue"}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-full bg-[#c8f451] px-2.5 py-1 text-[10px] font-semibold text-black">
                          {booking.venue?.category || "Venue"}
                        </span>
                      </div>

                      {booking.venue?.location && (
                        <div className="mt-3 flex items-center gap-1.5 text-xs text-black/45">
                          <MapPin className="h-3.5 w-3.5" />

                          <span className="truncate">
                            {booking.venue.location.city},{" "}
                            {booking.venue.location.state}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Section>
            </section>

            {/* ========================================================
                DATE & TIME
            ======================================================== */}

            <Section title="Schedule" icon={Clock3}>
              <div className="grid grid-cols-2 gap-3">
                <InfoCard
                  icon={CalendarDays}
                  label="Date"
                  value={new Date(booking.bookingDate).toLocaleDateString(
                    "en-US",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                />

                <InfoCard
                  icon={Clock3}
                  label="Time"
                  value={`${formattedStartTime} — ${formattedEndTime}`}
                />
              </div>
            </Section>

            <Separator className="bg-black/10" />

            {/* ========================================================
                CUSTOMER
            ======================================================== */}

            <Section title="Customer" icon={User}>
              <div className="rounded-2xl bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-xs font-bold text-[#c8f451]">
                    {getInitials(booking.vendor?.name || "Customer")}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-black">Customer</p>

                    <p className="mt-0.5 truncate text-xs text-black/40">
                      ID: {booking.customer}
                    </p>
                  </div>
                </div>
              </div>
            </Section>

            {/* ========================================================
                VENDOR
            ======================================================== */}

            <Section title="Vendor" icon={User}>
              <div className="rounded-2xl bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c8f451] text-sm font-bold text-black">
                    {getInitials(booking.vendor?.name)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-black">
                      {booking.vendor?.name || "Unknown vendor"}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5 text-xs text-black/40">
                      <Mail className="h-3.5 w-3.5" />

                      <span className="truncate">
                        {booking.vendor?.email || "No email available"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            <Separator className="bg-black/10" />

            {/* ========================================================
                PAYMENT
            ======================================================== */}

            <Section title="Payment" icon={CreditCard}>
              <div className="space-y-3">
                <div className="rounded-2xl bg-white p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-black/40">Total amount</p>

                      <p className="mt-1 text-2xl font-bold text-black">
                        PKR {Number(booking.totalAmount).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c8f451]">
                      <Tag className="h-4 w-4 text-black" />
                    </div>
                  </div>

                  <Separator className="my-4 bg-black/10" />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-black/40">Price per hour</p>

                      <p className="mt-1 text-sm font-semibold text-black">
                        PKR {Number(booking.pricePerHour).toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-black/40">Duration</p>

                      <p className="mt-1 text-sm font-semibold text-black">
                        {booking.duration}{" "}
                        {booking.duration === 1 ? "hour" : "hours"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <PaymentStatusCard
                    label="Payment status"
                    value={booking.paymentStatus}
                  />

                  <PaymentMethodCard method={booking.paymentMethod} />
                </div>
              </div>
            </Section>

            {/* ========================================================
                PAYMENT ID
            ======================================================== */}

            {booking.paymentId && (
              <div className="rounded-xl bg-white px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-black/40">Payment ID</span>

                  <span className="max-w-55 truncate text-xs font-medium text-black/60">
                    {booking.paymentId}
                  </span>
                </div>
              </div>
            )}

            <Separator className="bg-black/10" />

            {/* ========================================================
                TIMESTAMPS
            ======================================================== */}

            <Section title="Booking information" icon={CalendarDays}>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  <span className="text-xs text-black/40">Created</span>

                  <span className="text-xs font-medium text-black/60">
                    {formattedCreatedAt}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  <span className="text-xs text-black/40">Expires</span>

                  <span className="text-xs font-medium text-black/60">
                    {formattedExpiresAt}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  <span className="text-xs text-black/40">Last updated</span>

                  <span className="text-xs font-medium text-black/60">
                    {new Date(booking.updatedAt).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </Section>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* ============================================================
   SECTION
============================================================ */

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8f451]">
          <Icon className="h-3.5 w-3.5 text-black" />
        </div>

        <h3 className="text-sm font-semibold text-black">{title}</h3>
      </div>

      {children}
    </section>
  );
}

/* ============================================================
   INFO CARD
============================================================ */

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-white p-4">
      <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#c8f451]">
        <Icon className="h-3.5 w-3.5 text-black" />
      </div>

      <p className="text-[10px] font-bold tracking-[0.12em] text-black/30 uppercase">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-black/75">{value}</p>
    </div>
  );
}

/* ============================================================
   BOOKING STATUS
============================================================ */

function BookingStatusBadge({ status }: { status: Booking["status"] }) {
  const config = {
    pending: {
      label: "Pending",
      className: "bg-amber-100 text-amber-700",
      icon: Clock3,
    },

    confirmed: {
      label: "Confirmed",
      className: "bg-[#c8f451] text-black",
      icon: CheckCircle2,
    },

    cancelled: {
      label: "Cancelled",
      className: "bg-red-50 text-red-500",
      icon: XCircle,
    },

    completed: {
      label: "Completed",
      className: "bg-blue-50 text-blue-600",
      icon: CheckCircle2,
    },

    expired: {
      label: "Expired",
      className: "bg-black/5 text-black/40",
      icon: Clock3,
    },
  };

  const current = status ? config[status] : null;

  if (!current) {
    return (
      <div className="rounded-full bg-black/5 px-3 py-1.5 text-xs font-semibold text-black/40">
        Unknown
      </div>
    );
  }

  const Icon = current.icon;

  return (
    <div
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${current.className}`}
    >
      <Icon className="h-3.5 w-3.5" />

      {current.label}
    </div>
  );
}

/* ============================================================
   PAYMENT STATUS
============================================================ */

function PaymentStatusCard({
  label,
  value,
}: {
  label: string;
  value: Booking["paymentStatus"];
}) {
  const config = {
    pending: {
      label: "Pending",
      className: "bg-amber-100 text-amber-700",
    },

    paid: {
      label: "Paid",
      className: "bg-[#c8f451] text-black",
    },

    failed: {
      label: "Failed",
      className: "bg-red-50 text-red-500",
    },

    refunded: {
      label: "Refunded",
      className: "bg-blue-50 text-blue-600",
    },
  };

  const current = value ? config[value] : null;

  return (
    <div className="rounded-xl bg-white p-4">
      <p className="text-xs text-black/40">{label}</p>

      <span
        className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
          current?.className || "bg-black/5 text-black/40"
        }`}
      >
        {current?.label || "Not available"}
      </span>
    </div>
  );
}

/* ============================================================
   PAYMENT METHOD
============================================================ */

function PaymentMethodCard({ method }: { method: Booking["paymentMethod"] }) {
  const labels = {
    stripe: "Stripe",
    cash: "Cash",
    jazzcash: "JazzCash",
    easypaisa: "EasyPaisa",
  };

  return (
    <div className="rounded-xl bg-white p-4">
      <p className="text-xs text-black/40">Payment method</p>

      <p className="mt-2 text-sm font-semibold text-black">
        {method ? labels[method] : "Not selected"}
      </p>
    </div>
  );
}

/* ============================================================
   HELPERS
============================================================ */

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);

  const date = new Date();

  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function getInitials(name?: string) {
  if (!name) return "—";

  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
