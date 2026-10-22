import { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  MapPin,
  Pencil,
  RefreshCw,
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

import { useAdminVenues } from "@/api/queries/admin/venues";

import type { AdminVenue } from "@/types/admin/venue";
import AdminViewVenueDrawer from "./view-venue";
import AdminEditVenueDrawer from "./edit-venue";

export default function AdminVenuesTable() {
  const [viewOpen, setViewOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);

  const [selectedVenue, setSelectedVenue] = useState<AdminVenue | null>(null);
  
  const [page, setPage] = useState(1);
  
  const ITEMS_PER_PAGE = 10;

  const { data, isLoading, isError, refetch } = useAdminVenues(
    page,
    ITEMS_PER_PAGE
  );

  const venues: AdminVenue[] = data?.data ?? [];
  const pagination = data?.pagination;

  const totalVenues = pagination?.totalVenues ?? 0;
  const totalPages = pagination?.totalPages ?? 0;
  const currentPage = pagination?.currentPage ?? page;

  const startItem =
    totalVenues > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0;

  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalVenues);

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

  /* ------------------------------------------------------------
     HANDLERS
  ------------------------------------------------------------ */

  const handleViewOpen = (venue: AdminVenue) => {
    setSelectedVenue(venue);
    setViewOpen(true);
  };

  const handleUpdateOpen = (venue: AdminVenue) => {
    setSelectedVenue(venue);
    setUpdateOpen(true);
  };

  if (isLoading) {
    return (
      <section className="w-full">
        <div className="mb-6 space-y-2">
          <div className="h-3 w-32 animate-pulse rounded bg-black/10" />

          <div className="h-7 w-40 animate-pulse rounded bg-black/10" />

          <div className="h-4 w-72 animate-pulse rounded bg-black/5" />
        </div>

        <div className="overflow-hidden rounded-2xl bg-white">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="flex h-[73px] items-center gap-6 border-b border-black/5 px-5"
            >
              <div className="h-10 w-10 animate-pulse rounded-xl bg-black/5" />

              <div className="h-4 w-44 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-32 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-24 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-24 animate-pulse rounded bg-black/5" />

              <div className="h-4 w-20 animate-pulse rounded bg-black/5" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------
     ERROR
  ------------------------------------------------------------ */

  if (isError) {
    return (
      <section className="w-full">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
            Venue management
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-black">
            All Venues
          </h2>

          <p className="mt-1.5 text-sm text-black/45">
            Manage all sports venues across the platform.
          </p>
        </div>

        <div className="rounded-2xl bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3f1e9] text-black/25">
            <Building2 className="h-5 w-5" />
          </div>

          <p className="mt-4 text-sm font-medium text-red-500">
            Unable to load venues.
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

  return (
    <section className="w-full">
      {/* =========================================================
          HEADER
      ========================================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
            Venue management
          </p>

          <div className="mt-2 flex items-center gap-3">
            <h2 className="text-2xl font-semibold tracking-tight text-black">
              All Venues
            </h2>

            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black/55">
              {venues.length}
            </span>
          </div>

          <p className="mt-1.5 text-sm text-black/45">
            Manage every venue registered on the platform.
          </p>
        </div>
      </div>

      {/* =========================================================
          TABLE
      ========================================================= */}

      <div className="overflow-hidden rounded-2xl bg-white">
        <div className="overflow-x-auto">
          <Table className="min-w-[1150px]">
            <TableHeader>
              <TableRow className="border-b border-black/5 bg-white">
                <TableHead className="h-12 pl-5 text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Venue
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Vendor
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Sport
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Location
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Price
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Status
                </TableHead>

                <TableHead className="text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Approval
                </TableHead>

                <TableHead className="pr-5 text-right text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {totalVenues > 0 ? (
                venues.map((venue: AdminVenue) => (
                  <TableRow
                    key={venue._id}
                    className="border-b border-black/5 transition-colors hover:bg-[#f3f1e9]/50"
                  >
                    {/* =================================================
                        VENUE
                    ================================================= */}

                    <TableCell className="py-4 pl-5">
                      <div className="flex items-center gap-3">
                        {/* IMAGE */}

                        <div className="flex shrink-0 items-center">
                          {venue.images?.length > 0 ? (
                            <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-[#f3f1e9]">
                              <img
                                src={venue.images[0]?.url}
                                alt={venue.name}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                              />

                              {venue.images.length > 1 && (
                                <span className="absolute right-1 bottom-1 rounded-full bg-black px-1.5 py-0.5 text-[8px] font-bold text-[#c8f451]">
                                  +{venue.images.length - 1}
                                </span>
                              )}
                            </div>
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3f1e9] text-black/30">
                              <Building2 className="h-5 w-5" />
                            </div>
                          )}
                        </div>

                        {/* INFO */}

                        <div className="min-w-0">
                          <p className="max-w-[190px] truncate text-sm font-semibold text-black">
                            {venue.name}
                          </p>

                          <p className="mt-1 max-w-[190px] truncate text-[11px] text-black/35">
                            {venue._id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* =================================================
                        VENDOR
                    ================================================= */}

                    <TableCell>
                      {venue.vendor ? (
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="max-w-[150px] truncate text-sm font-medium text-black">
                              {venue.vendor.name}
                            </p>

                            {venue.vendor.isVerified && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-black" />
                            )}
                          </div>

                          <p className="mt-1 max-w-[170px] truncate text-xs text-black/35">
                            {venue.vendor.email}
                          </p>
                        </div>
                      ) : (
                        <span className="text-xs text-black/35">No vendor</span>
                      )}
                    </TableCell>

                    {/* =================================================
                        SPORT
                    ================================================= */}

                    <TableCell>
                      <span className="inline-flex rounded-full bg-[#c8f451] px-3 py-1 text-xs font-semibold text-black">
                        {venue.category || "—"}
                      </span>
                    </TableCell>

                    {/* =================================================
                        LOCATION
                    ================================================= */}

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f3f1e9]">
                          <MapPin className="h-3.5 w-3.5 text-black/55" />
                        </div>

                        <div>
                          <p className="text-sm text-black">
                            {venue.location?.city || "—"}
                          </p>

                          <p className="mt-0.5 text-xs text-black/35">
                            {venue.location?.state || "—"}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* =================================================
                        PRICE
                    ================================================= */}

                    <TableCell>
                      <div className="whitespace-nowrap">
                        <span className="text-sm font-bold text-black">
                          PKR {Number(venue.pricePerHour ?? 0).toLocaleString()}
                        </span>

                        <span className="ml-1 text-xs text-black/35">/hr</span>
                      </div>
                    </TableCell>

                    {/* =================================================
                        ACTIVE STATUS
                    ================================================= */}

                    <TableCell>
                      <StatusBadge
                        active={Boolean(venue.isActive)}
                        activeLabel="Active"
                        inactiveLabel="Inactive"
                      />
                    </TableCell>

                    {/* =================================================
                        APPROVAL STATUS
                    ================================================= */}

                    <TableCell>
                      <StatusBadge
                        active={Boolean(venue.isApproved)}
                        activeLabel="Approved"
                        inactiveLabel="Pending"
                      />
                    </TableCell>

                    {/* =================================================
                        ACTIONS
                    ================================================= */}

                    <TableCell className="pr-5">
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewOpen(venue)}
                          className="h-8 rounded-full bg-[#f3f1e9] px-3 text-xs font-semibold text-black/70 hover:bg-black hover:text-white"
                        >
                          <Eye className="mr-1.5 h-3.5 w-3.5" />
                          View
                        </Button>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUpdateOpen(venue)}
                          className="h-8 rounded-full bg-[#c8f451] px-3 text-xs font-semibold text-black hover:bg-[#b8e743]"
                        >
                          <Pencil className="mr-1.5 h-3.5 w-3.5" />
                          Edit
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-72">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3f1e9] text-black/25">
                        <Building2 className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-black">
                        No venues found
                      </h3>

                      <p className="mt-1 max-w-xs text-xs leading-5 text-black/40">
                        There are currently no venues registered on the
                        platform.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* ===========================================================
          PAGINATION
      =========================================================== */}

      {totalVenues > 0 && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-black/40">
            Showing{" "}
            <span className="font-medium text-black/70">
              {startItem}-{endItem}
            </span>{" "}
            of{" "}
            <span className="font-medium text-black/70">{totalVenues}</span>{" "}
            venues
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

                {/* PAGE NUMBERS */}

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

      <AdminViewVenueDrawer
        venue={selectedVenue}
        open={viewOpen}
        setOpen={setViewOpen}
      />

      <AdminEditVenueDrawer
        venue={selectedVenue}
        open={updateOpen}
        setOpen={setUpdateOpen}
      />
    </section>
  );
}

function StatusBadge({
  active,
  activeLabel,
  inactiveLabel,
}: {
  active: boolean;
  activeLabel: string;
  inactiveLabel: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold ${
        active ? "bg-[#c8f451] text-black" : "bg-black/5 text-black/40"
      }`}
    >
      {active ? (
        <CheckCircle2 className="h-3.5 w-3.5" />
      ) : (
        <XCircle className="h-3.5 w-3.5" />
      )}

      {active ? activeLabel : inactiveLabel}
    </div>
  );
}
