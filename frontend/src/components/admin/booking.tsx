import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CreditCard,
  Eye,
  MapPin,
  RefreshCw,
  User,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

import { useAdminBookings } from "@/api/queries/admin/booking";

import type {
  AdminBooking,
  BookingStatus,
  PaymentStatus,
} from "@/types/admin/booking";
import AdminViewBookingDrawer from "./view-booking";

export default function AdminBookingsTable() {
  const [viewOpen, setViewOpen] = useState<boolean>(false);
  const [selectedBooking, setSelectedBooking] = useState<AdminBooking | null>(
    null
  );
  const ITEMS_PER_PAGE = 10;

  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch } = useAdminBookings(
    page,
    ITEMS_PER_PAGE
  );

  const bookings: AdminBooking[] = data?.data ?? [];
  const pagination = data?.pagination;

  const totalBookings = pagination?.totalBookings ?? 0;
  const totalPages = pagination?.totalPages ?? 0;
  const currentPage = pagination?.currentPage ?? page;

  const startItem =
    totalBookings > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0;

  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalBookings);

  const pages = useMemo(() => {
    if (totalPages <= 0) return [];

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [1, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, currentPage - 1, currentPage, currentPage + 1, totalPages];
  }, [currentPage, totalPages]);

  /* -------------------------------------------------------
   * HELPERS
   * ----------------------------------------------------- */

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");

    const date = new Date();

    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const handleViewBooking = (booking: AdminBooking) => {
    setSelectedBooking(booking);
    setViewOpen(true);
  };

  /* -------------------------------------------------------
   * LOADING
   * ----------------------------------------------------- */

  if (isLoading) {
    return (
      <section className="w-full">
        <div className="mb-6 space-y-2">
          <div className="h-3 w-28 animate-pulse rounded bg-black/10" />

          <div className="h-7 w-40 animate-pulse rounded bg-black/10" />

          <div className="h-4 w-72 animate-pulse rounded bg-black/5" />
        </div>

        <div className="overflow-hidden rounded-2xl bg-white">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="flex h-[73px] items-center gap-6 border-b border-black/5 px-5"
            >
              <div className="h-10 w-10 animate-pulse rounded-full bg-black/5" />

              <div className="h-4 w-40 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-32 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-24 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-20 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-24 animate-pulse rounded bg-black/5" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  /* -------------------------------------------------------
   * ERROR
   * ----------------------------------------------------- */

  if (isError) {
    return (
      <section className="w-full">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
            Booking management
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-black">
            All Bookings
          </h2>

          <p className="mt-1.5 text-sm text-black/45">
            Manage bookings across the entire platform.
          </p>
        </div>

        <div className="rounded-2xl bg-white px-6 py-16 text-center">
          <p className="text-sm font-medium text-red-500">
            Unable to load bookings.
          </p>

          <p className="mt-1 text-xs text-black/40">
            Please try again in a moment.
          </p>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            className="mt-4 gap-2 text-black/50 hover:bg-[#f3f1e9] hover:text-black"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try again
          </Button>
        </div>
      </section>
    );
  }

  /* -------------------------------------------------------
   * MAIN
   * ----------------------------------------------------- */

  return (
    <section className="w-full">
      {/* HEADER */}

      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
          Booking management
        </p>

        <div className="mt-2 flex items-center gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-black">
            All Bookings
          </h2>

          <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black/55">
            {bookings.length}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-black/45">
          Monitor and manage bookings across users, venues and vendors.
        </p>
      </div>

      {/* TABLE */}

      <div className="overflow-hidden rounded-2xl bg-white">
        <div className="overflow-x-auto">
          <Table className="min-w-[1200px]">
            <TableHeader>
              <TableRow className="border-b border-black/5 bg-white">
                <TableHead className="h-12 pl-5 text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Customer
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Venue
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Booking
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Amount
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Payment
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Status
                </TableHead>

                <TableHead className="pr-5 text-right text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {totalBookings > 0 ? (
                bookings.map((booking) => (
                  <TableRow
                    key={booking._id}
                    className="border-b border-black/5 transition-colors hover:bg-[#f3f1e9]/50"
                  >
                    {/* CUSTOMER */}

                    <TableCell className="py-4 pl-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3f1e9]">
                          <User className="h-4 w-4 text-black/45" />
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-[180px] truncate text-sm font-semibold text-black">
                            {booking.customer?.name || "Unknown user"}
                          </p>

                          <p className="mt-1 max-w-[180px] truncate text-xs text-black/35">
                            {booking.customer?.email || "No email"}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* VENUE */}

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#f3f1e9]">
                          {booking.venue?.images?.[0]?.url ? (
                            <img
                              src={booking.venue.images[0].url}
                              alt={booking.venue.name}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <MapPin className="h-4 w-4 text-black/25" />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-[180px] truncate text-sm font-semibold text-black">
                            {booking.venue?.name || "Unknown venue"}
                          </p>

                          <div className="mt-1 flex items-center gap-1.5">
                            <span className="rounded-full bg-[#c8f451] px-2 py-0.5 text-[10px] font-semibold text-black">
                              {booking.venue?.category || "—"}
                            </span>

                            <span className="text-xs text-black/35">
                              {booking.venue?.location?.city || "—"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </TableCell>

                    {/* BOOKING */}

                    <TableCell>
                      <div>
                        <div className="flex items-center gap-2">
                          <CalendarDays className="h-3.5 w-3.5 text-black/35" />

                          <span className="text-sm font-medium text-black">
                            {formatDate(booking.bookingDate)}
                          </span>
                        </div>

                        <div className="mt-1 flex items-center gap-2">
                          <Clock3 className="h-3.5 w-3.5 text-black/30" />

                          <span className="text-xs text-black/45">
                            {formatTime(booking.startTime)} —{" "}
                            {formatTime(booking.endTime)}
                          </span>
                        </div>

                        <p className="mt-1 text-[11px] text-black/30">
                          {booking.duration}{" "}
                          {booking.duration === 1 ? "hour" : "hours"}
                        </p>
                      </div>
                    </TableCell>

                    {/* AMOUNT */}

                    <TableCell>
                      <div className="whitespace-nowrap">
                        <p className="text-sm font-bold text-black">
                          PKR {Number(booking.totalAmount).toLocaleString()}
                        </p>

                        <p className="mt-1 text-[11px] text-black/35">
                          PKR {Number(booking.pricePerHour).toLocaleString()}
                          /hr
                        </p>
                      </div>
                    </TableCell>

                    {/* PAYMENT */}

                    <TableCell>
                      <PaymentBadge status={booking.paymentStatus} />
                    </TableCell>

                    {/* STATUS */}

                    <TableCell>
                      <BookingStatusBadge status={booking.status} />
                    </TableCell>

                    {/* ACTIONS */}

                    <TableCell className="pr-5">
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewBooking(booking)}
                          className="h-8 rounded-full bg-[#f3f1e9] px-3 text-xs font-semibold text-black/70 hover:bg-black hover:text-white"
                        >
                          <Eye className="mr-1.5 h-3.5 w-3.5" />
                          View
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-72">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3f1e9] text-black/25">
                        <CalendarDays className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-black">
                        No bookings yet
                      </h3>

                      <p className="mt-1 max-w-xs text-xs leading-5 text-black/40">
                        Bookings made across the platform will appear here.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* PAGINATION */}

      {totalBookings > 0 && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-black/40">
            Showing{" "}
            <span className="font-medium text-black/70">
              {startItem}-{endItem}
            </span>{" "}
            of{" "}
            <span className="font-medium text-black/70">{totalBookings}</span>{" "}
            bookings
          </p>

          {totalPages > 1 && (
            <Pagination className="mx-0 w-auto justify-end">
              <PaginationContent className="gap-1">
                {/* PREVIOUS */}

                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentPage === 1}
                    onClick={() =>
                      setPage((current) => Math.max(1, current - 1))
                    }
                    className="h-8 w-8 rounded-full text-black/40 hover:bg-[#f3f1e9] hover:text-black disabled:opacity-20"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                </PaginationItem>

                {/* PAGES */}

                {pages.map((item, index) => {
                  const previous = pages[index - 1];

                  const ellipsis = index > 0 && item - previous > 1;

                  return (
                    <PaginationItem key={item}>
                      {ellipsis ? (
                        <span className="flex h-8 w-8 items-center justify-center text-xs text-black/30">
                          ...
                        </span>
                      ) : (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setPage(item)}
                          className={`h-8 w-8 rounded-full text-xs ${
                            currentPage === item
                              ? "bg-black font-semibold text-white hover:bg-black/85 hover:text-white"
                              : "text-black/40 hover:bg-[#f3f1e9] hover:text-black"
                          }`}
                        >
                          {item}
                        </Button>
                      )}
                    </PaginationItem>
                  );
                })}

                {/* NEXT */}

                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                    className="h-8 w-8 rounded-full text-black/40 hover:bg-[#f3f1e9] hover:text-black disabled:opacity-20"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}
      <AdminViewBookingDrawer
        open={viewOpen}
        booking={selectedBooking}
        setOpen={setViewOpen}
      />
    </section>
  );
}

/* =========================================================
 * BOOKING STATUS BADGE
 * ======================================================= */

function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const config: Record<
    BookingStatus,
    {
      label: string;
      className: string;
      icon: React.ElementType;
    }
  > = {
    pending: {
      label: "Pending",
      className: "bg-black/5 text-black/50",
      icon: Clock3,
    },

    confirmed: {
      label: "Confirmed",
      className: "bg-[#c8f451] text-black",
      icon: CheckCircle2,
    },

    completed: {
      label: "Completed",
      className: "bg-black text-white",
      icon: CheckCircle2,
    },

    cancelled: {
      label: "Cancelled",
      className: "bg-red-50 text-red-500",
      icon: XCircle,
    },

    expired: {
      label: "Expired",
      className: "bg-black/5 text-black/35",
      icon: Clock3,
    },
  };

  const current = config[status] ?? config.pending;

  const Icon = current.icon;

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${current.className}`}
    >
      <Icon className="h-3.5 w-3.5" />

      {current.label}
    </div>
  );
}

/* =========================================================
 * PAYMENT BADGE
 * ======================================================= */

function PaymentBadge({ status }: { status: PaymentStatus }) {
  const config: Record<
    PaymentStatus,
    {
      label: string;
      className: string;
    }
  > = {
    pending: {
      label: "Pending",
      className: "bg-black/5 text-black/50",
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
      className: "bg-black text-white",
    },
  };

  const current = config[status] ?? config.pending;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full ${
          status === "paid"
            ? "bg-[#c8f451]"
            : status === "failed"
              ? "bg-red-50"
              : "bg-[#f3f1e9]"
        }`}
      >
        <CreditCard
          className={`h-3.5 w-3.5 ${
            status === "failed" ? "text-red-500" : "text-black/55"
          }`}
        />
      </div>

      <span
        className={`text-xs font-semibold ${
          status === "paid"
            ? "text-black/70"
            : status === "failed"
              ? "text-red-500"
              : "text-black/40"
        }`}
      >
        {current.label}
      </span>
    </div>
  );
}
