import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Mail,
  MapPin,
  ShieldCheck,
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

import type { AdminBooking } from "@/types/admin/booking";

export default function AdminViewBookingDrawer({
  booking,
  open,
  setOpen,
}: {
  booking: AdminBooking | null;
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

  const formattedUpdatedAt = new Date(booking.updatedAt).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  const formattedExpiresAt = booking.expiresAt
    ? new Date(booking.expiresAt).toLocaleString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-xl"
      >
        {/* HEADER */}
        <SheetHeader className="bg-cream border-b border-black/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-[#c8f451]">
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

        {/* CONTENT */}
        <div className="h-[calc(100vh-100px)] overflow-y-auto">
          <div className="space-y-6 p-6">
            {/* BOOKING OVERVIEW */}
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-black/35 uppercase">
                    Booking
                  </p>

                  <h2 className="mt-2 text-xl font-bold tracking-tight text-black">
                    {booking.venue?.name || "Unknown Venue"}
                  </h2>

                  <p className="mt-1 truncate text-xs text-black/35">
                    ID: {booking._id}
                  </p>
                </div>

                <BookingStatusBadge status={booking.status} />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#c8f451] px-3 py-1.5 text-xs font-semibold text-black">
                  {booking.venue?.category || "Unknown"}
                </span>

                <PaymentStatusBadge status={booking.paymentStatus} />
              </div>
            </div>

            <Separator className="bg-black/10" />

            {/* CUSTOMER */}
            <Section title="Customer" icon={User}>
              <div className="rounded-2xl bg-white p-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c8f451]">
                    <User className="h-5 w-5 text-black" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-black">
                      {booking.customer?.name || "Unknown customer"}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-black/35" />

                      <p className="truncate text-xs text-black/45">
                        {booking.customer?.email || "No email"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <InfoCard
                    label="Verification"
                    value={
                      booking.customer?.isVerified ? "Verified" : "Unverified"
                    }
                    active={Boolean(booking.customer?.isVerified)}
                  />

                  <InfoCard
                    label="Access"
                    value={booking.customer?.hasAccess ? "Allowed" : "Blocked"}
                    active={Boolean(booking.customer?.hasAccess)}
                  />
                </div>

                <div className="mt-3 rounded-xl bg-[#f3f1e9] px-3 py-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-black/40">Role</span>

                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-black">
                      {booking.customer?.role || "user"}
                    </span>
                  </div>
                </div>

                <p className="mt-3 truncate text-[11px] text-black/30">
                  User ID: {booking.customer?._id || "—"}
                </p>
              </div>
            </Section>

            {/* VENUE */}
            <Section title="Venue" icon={MapPin}>
              <div className="rounded-2xl bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f3f1e9]">
                    {booking.venue?.images?.[0]?.url ? (
                      <img
                        src={booking.venue.images[0].url}
                        alt={booking.venue.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <MapPin className="h-4 w-4 text-black/30" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-black">
                      {booking.venue?.name || "Unknown venue"}
                    </p>

                    <p className="mt-1 text-xs text-black/40">
                      {booking.venue?.category || "—"}
                    </p>
                  </div>
                </div>

                <Separator className="my-4 bg-black/5" />

                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-black/35" />

                  <div>
                    <p className="text-sm font-medium text-black">
                      {booking.venue?.location?.address || "No address"}
                    </p>

                    <p className="mt-1 text-xs text-black/40">
                      {booking.venue?.location?.city || "—"},{" "}
                      {booking.venue?.location?.state || "—"},{" "}
                      {booking.venue?.location?.country || "—"}
                    </p>
                  </div>
                </div>

                <p className="mt-4 truncate text-[11px] text-black/30">
                  Venue ID: {booking.venue?._id || "—"}
                </p>
              </div>
            </Section>

            {/* BOOKING SCHEDULE */}
            <Section title="Schedule" icon={Clock3}>
              <div className="rounded-2xl bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c8f451]">
                    <CalendarDays className="h-4 w-4 text-black" />
                  </div>

                  <div>
                    <p className="text-xs text-black/40">Booking date</p>

                    <p className="mt-1 text-sm font-bold text-black">
                      {formattedBookingDate}
                    </p>
                  </div>
                </div>

                <Separator className="my-4 bg-black/5" />

                <div className="grid grid-cols-2 gap-3">
                  <ScheduleCard label="Start time" value={booking.startTime} />

                  <ScheduleCard label="End time" value={booking.endTime} />
                </div>

                <div className="mt-3 rounded-xl bg-[#f3f1e9] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-black/40">Duration</span>

                    <span className="text-sm font-bold text-black">
                      {booking.duration}{" "}
                      {booking.duration === 1 ? "hour" : "hours"}
                    </span>
                  </div>
                </div>
              </div>
            </Section>

            {/* PAYMENT */}
            <Section title="Payment" icon={CreditCard}>
              <div className="rounded-2xl bg-white p-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#f3f1e9] p-4">
                    <p className="text-xs text-black/40">Price / hour</p>

                    <p className="mt-1 text-lg font-bold text-black">
                      PKR {Number(booking.pricePerHour).toLocaleString()}
                    </p>
                  </div>

                  <div className="rounded-xl bg-black p-4 text-white">
                    <p className="text-xs text-white/50">Total amount</p>

                    <p className="mt-1 text-lg font-bold text-[#c8f451]">
                      PKR {Number(booking.totalAmount).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <DetailRow
                    label="Payment status"
                    value={booking.paymentStatus || "—"}
                  />

                  <DetailRow
                    label="Payment method"
                    value={booking.paymentMethod || "Not available"}
                  />

                  <DetailRow
                    label="Payment ID"
                    value={booking.paymentId || "Not available"}
                  />
                </div>
              </div>
            </Section>

            {/* STATUS */}
            <Section title="Booking Status" icon={ShieldCheck}>
              <div className="grid grid-cols-2 gap-3">
                <StatusCard
                  label="Booking"
                  value={booking.status}
                  active={booking.status === "confirmed"}
                  activeIcon={CheckCircle2}
                  inactiveIcon={Clock3}
                />

                <StatusCard
                  label="Payment"
                  value={booking.paymentStatus}
                  active={booking.paymentStatus === "paid"}
                  activeIcon={CheckCircle2}
                  inactiveIcon={XCircle}
                />
              </div>
            </Section>

            {/* EXPIRATION */}
            {formattedExpiresAt && (
              <div className="flex items-start justify-between gap-4 rounded-xl bg-white px-4 py-3">
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-black/40" />

                  <span className="text-xs text-black/40">Expires at</span>
                </div>

                <span className="text-right text-xs font-medium text-black/60">
                  {formattedExpiresAt}
                </span>
              </div>
            )}

            <Separator className="bg-black/10" />

            {/* DATES */}
            <Section title="Record Information" icon={CalendarDays}>
              <div className="space-y-2">
                <DateRow label="Created" value={formattedCreatedAt} />

                <DateRow label="Last updated" value={formattedUpdatedAt} />
              </div>
            </Section>

            {/* VENDOR */}
            <div className="rounded-xl bg-white px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-black/40">Vendor ID</span>

                <span className="max-w-[220px] truncate text-xs font-medium text-black/60">
                  {booking.vendor || "—"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION                                                                     */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/* BOOKING STATUS                                                              */
/* -------------------------------------------------------------------------- */

function BookingStatusBadge({ status }: { status: string }) {
  const isConfirmed = status === "confirmed";
  const isCancelled = status === "cancelled";
  const isCompleted = status === "completed";

  const className =
    isConfirmed || isCompleted
      ? "bg-[#c8f451] text-black"
      : isCancelled
        ? "bg-red-50 text-red-500"
        : "bg-black/5 text-black/45";

  const Icon =
    isConfirmed || isCompleted ? CheckCircle2 : isCancelled ? XCircle : Clock3;

  return (
    <div
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${className}`}
    >
      <Icon className="h-3.5 w-3.5" />

      <span className="capitalize">{status || "Unknown"}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PAYMENT STATUS                                                              */
/* -------------------------------------------------------------------------- */

function PaymentStatusBadge({ status }: { status: string }) {
  const isPaid = status === "paid";

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        isPaid ? "bg-black text-[#c8f451]" : "bg-black/5 text-black/45"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* INFO CARD                                                                   */
/* -------------------------------------------------------------------------- */

function InfoCard({
  label,
  value,
  active,
}: {
  label: string;
  value: string;
  active: boolean;
}) {
  return (
    <div className="rounded-xl bg-[#f3f1e9] p-3">
      <p className="text-xs text-black/40">{label}</p>

      <div className="mt-2 flex items-center gap-1.5">
        {active ? (
          <CheckCircle2 className="h-3.5 w-3.5 text-black" />
        ) : (
          <XCircle className="h-3.5 w-3.5 text-black/25" />
        )}

        <span
          className={`text-xs font-semibold ${
            active ? "text-black" : "text-black/35"
          }`}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SCHEDULE CARD                                                               */
/* -------------------------------------------------------------------------- */

function ScheduleCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#f3f1e9] p-3">
      <p className="text-xs text-black/40">{label}</p>

      <p className="mt-1 text-sm font-bold text-black">{value || "—"}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STATUS CARD                                                                 */
/* -------------------------------------------------------------------------- */

function StatusCard({
  label,
  value,
  active,
  activeIcon: ActiveIcon,
  inactiveIcon: InactiveIcon,
}: {
  label: string;
  value: string;
  active: boolean;
  activeIcon: React.ElementType;
  inactiveIcon: React.ElementType;
}) {
  const Icon = active ? ActiveIcon : InactiveIcon;

  return (
    <div className="rounded-xl bg-white p-4">
      <p className="text-xs text-black/40">{label}</p>

      <div className="mt-2 flex items-center gap-2">
        <Icon
          className={`h-4 w-4 ${active ? "text-black" : "text-black/30"}`}
        />

        <span
          className={`text-sm font-medium capitalize ${
            active ? "text-black" : "text-black/40"
          }`}
        >
          {value || "Unknown"}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* DETAIL ROW                                                                  */
/* -------------------------------------------------------------------------- */

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs text-black/40">{label}</span>

      <span className="max-w-[230px] truncate text-right text-xs font-medium text-black/65">
        {value}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* DATE ROW                                                                    */
/* -------------------------------------------------------------------------- */

function DateRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
      <div className="flex items-center gap-2">
        <CalendarDays className="h-4 w-4 text-black/35" />

        <span className="text-xs text-black/40">{label}</span>
      </div>

      <span className="text-xs font-medium text-black/60">{value}</span>
    </div>
  );
}
