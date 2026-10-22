import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CreditCard,
  Eye,
  MapPin,
  Pencil,
  RefreshCw,
  TicketCheck,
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

import { useUserBookings } from "@/api/queries/user/booking";
import type { Booking } from "@/types/user/booking";
import ViewBookingDrawer from "./view-booking";
import EditBookingDrawer from "./edit-booking";

const ITEMS_PER_PAGE = 10;

export default function UserBookingsTable() {
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch } = useUserBookings(
    page,
    ITEMS_PER_PAGE
  );

  const bookings: Booking[] = data?.data ?? [];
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
  /* ---------------- Helpers ---------------- */

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-PK", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");

    const date = new Date();

    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusClasses = (status: Booking["status"]) => {
    switch (status) {
      case "confirmed":
        return "bg-[#c8f451] text-black";

      case "pending":
        return "bg-amber-100 text-amber-700";

      case "cancelled":
        return "bg-red-50 text-red-500";

      case "completed":
        return "bg-blue-50 text-blue-600";

      case "expired":
        return "bg-black/5 text-black/40";

      default:
        return "bg-black/5 text-black/50";
    }
  };

  const handleViewOpen = (booking: Booking) => {
    setSelectedBooking(booking);
    setViewOpen(true);
  };

  const handleEditOpen = (booking: Booking) => {
    setSelectedBooking(booking);
    setEditOpen(true);
  };

  /* ---------------- Loading ---------------- */

  if (isLoading) {
    return (
      <section className="w-full">
        <div className="mb-6 space-y-2">
          <div className="h-3 w-28 animate-pulse rounded bg-black/10" />

          <div className="h-7 w-36 animate-pulse rounded bg-black/10" />

          <div className="h-4 w-64 animate-pulse rounded bg-black/5" />
        </div>

        <div className="overflow-hidden rounded-2xl bg-white">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex h-[73px] items-center gap-6 border-b border-black/5 px-5"
            >
              <div className="h-10 w-10 animate-pulse rounded-lg bg-black/5" />

              <div className="h-4 w-40 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-24 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-24 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-20 animate-pulse rounded bg-black/5" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  /* ---------------- Error ---------------- */

  if (isError) {
    return (
      <section className="w-full">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
            Booking management
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-black">
            My Bookings
          </h2>
        </div>

        <div className="rounded-2xl bg-white px-6 py-16 text-center">
          <p className="text-sm font-medium text-red-500">
            Unable to load your bookings.
          </p>

          <p className="mt-1 text-xs text-black/40">
            Please try again in a moment.
          </p>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            className="hover:bg-cream mt-4 gap-2 text-black/50 hover:text-black"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try again
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full">
      {/* HEADER */}

      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
          Booking management
        </p>

        <div className="mt-2 flex items-center gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-black">
            My Bookings
          </h2>

          <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black/55">
            {bookings.length}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-black/45">
          View and manage all your venue bookings.
        </p>
      </div>

      {/* TABLE */}

      <div className="overflow-hidden rounded-2xl bg-white">
        <div className="overflow-x-auto">
          <Table className="min-w-275">
            {/* HEADER */}

            <TableHeader>
              <TableRow className="border-b border-black/5 bg-white">
                <TableHead className="h-12 pl-5 text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Venue
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Date
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Time
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Duration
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
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            {/* BODY */}

            <TableBody>
              {totalBookings > 0 ? (
                bookings.map((booking: Booking) => {
                  return (
                    <TableRow
                      key={booking._id}
                      className="hover:bg-cream/50 border-b border-black/5 transition-colors"
                    >
                      {/* VENUE */}

                      <TableCell className="py-4 pl-5">
                        <div className="flex items-center gap-3">
                          <div className="bg-cream flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-black/40">
                            <TicketCheck className="h-5 w-5" />
                          </div>

                          <div className="min-w-0">
                            <p className="max-w-45 truncate text-sm font-semibold text-black">
                              {booking.venue?.name ?? "Venue unavailable"}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-xs text-black/35">
                              <MapPin className="h-3 w-3" />

                              {booking.venue?.location?.city ?? "—"}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* DATE */}

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="bg-cream flex h-7 w-7 items-center justify-center rounded-full">
                            <CalendarDays className="h-3.5 w-3.5 text-black/55" />
                          </div>

                          <span className="text-sm whitespace-nowrap text-black">
                            {formatDate(booking.bookingDate)}
                          </span>
                        </div>
                      </TableCell>

                      {/* TIME */}

                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock3 className="h-3.5 w-3.5 text-black/35" />

                          <span className="text-sm whitespace-nowrap text-black/70">
                            {formatTime(booking.startTime)} —{" "}
                            {formatTime(booking.endTime)}
                          </span>
                        </div>
                      </TableCell>

                      {/* DURATION */}

                      <TableCell>
                        <span className="text-sm text-black/60">
                          {booking.duration}{" "}
                          {booking.duration === 1 ? "hour" : "hours"}
                        </span>
                      </TableCell>

                      {/* AMOUNT */}

                      <TableCell>
                        <div className="whitespace-nowrap">
                          <span className="text-sm font-bold text-black">
                            PKR {Number(booking.totalAmount).toLocaleString()}
                          </span>
                        </div>
                      </TableCell>

                      {/* PAYMENT */}

                      <TableCell>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                            booking.paymentStatus === "paid"
                              ? "bg-[#c8f451] text-black"
                              : booking.paymentStatus === "failed"
                                ? "bg-red-50 text-red-500"
                                : "bg-black/5 text-black/50"
                          }`}
                        >
                          {booking.paymentStatus}
                        </span>
                      </TableCell>

                      {/* STATUS */}

                      <TableCell>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </TableCell>

                      {/* ACTION */}
                      <TableCell className="pr-5">
                        <div className="flex justify-end gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewOpen(booking)}
                            className="bg-cream h-8 rounded-full px-3 text-xs font-semibold text-black/70 hover:bg-black hover:text-white"
                          >
                            <Eye className="mr-1.5 h-3.5 w-3.5" />
                            View
                          </Button>
                          {booking?.status == "pending" &&
                          booking?.paymentStatus != "paid" ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditOpen(booking)}
                              className="h-8 rounded-full bg-[#c8f451] px-3 text-xs font-semibold text-black hover:bg-[#b8e743]"
                            >
                              <Pencil className="mr-1.5 h-3.5 w-3.5" />
                              Edit
                            </Button>
                          ) : (
                            ""
                          )}

                          {booking?.paymentStatus != "paid" ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"

                              className="h-8 w-8 rounded-full text-black/35 hover:bg-red-50 hover:text-green-500"
                            >
                              <CreditCard className="h-3.5 w-3.5" />
                              <span className="sr-only">Delete venue</span>
                            </Button>
                          ) : (
                            ""
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-72">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="bg-cream flex h-12 w-12 items-center justify-center rounded-xl text-black/25">
                        <TicketCheck className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-black">
                        No bookings yet
                      </h3>

                      <p className="mt-1 max-w-xs text-xs leading-5 text-black/40">
                        Your venue bookings will appear here once you make a
                        booking.
                      </p>

                      <Button className="mt-5 rounded-full bg-black px-4 text-xs font-semibold text-white hover:bg-black/85">
                        Browse Venues
                      </Button>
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
                    className="hover:bg-cream size-8 rounded-full text-black/40 hover:text-black disabled:opacity-20"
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
                        <span className="flex size-8 items-center justify-center text-xs text-black/30">
                          ...
                        </span>
                      ) : (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setPage(item)}
                          className={`size-8 rounded-full text-xs ${
                            currentPage === item
                              ? "bg-black font-semibold text-white hover:bg-black/85 hover:text-white"
                              : "hover:bg-cream text-black/40 hover:text-black"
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
                    className="hover:bg-cream size-8 rounded-full text-black/40 hover:text-black disabled:opacity-20"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}

      <ViewBookingDrawer
        open={viewOpen}
        setOpen={setViewOpen}
        booking={selectedBooking}
      />

      <EditBookingDrawer
        open={editOpen}
        setOpen={setEditOpen}
        booking={selectedBooking}
      />
    </section>
  );
}
