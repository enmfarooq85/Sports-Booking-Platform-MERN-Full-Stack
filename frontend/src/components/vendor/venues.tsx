
import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Eye,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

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

import { useVendorVenues } from "@/api/queries/vendor/venues";
import type { Venue } from "@/types/vendor/venue";

import AddVenueDrawer from "@/components/vendor/add-venue";
import ViewVenueDrawer from "@/components/vendor/view-venue";
import EditVenueDrawer from "@/components/vendor/edit-venue";

import { handleAxiosError } from "@/api/axios/axios-error";
import { toast } from "sonner";
import { useDeleteVenue } from "@/api/mutations/vendor/venues";

const ITEMS_PER_PAGE = 10;

export default function VendorVenuesTable() {
  const [page, setPage] = useState(1);

  const [addOpen, setAddOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);

  const { data, isLoading, isError, refetch, isFetching } =
    useVendorVenues(page, ITEMS_PER_PAGE);

  const deleteVenueMutation = useDeleteVenue();

  // These venues already represent the requested page.
  const venues: Venue[] = data?.data ?? [];

  const pagination = data?.pagination;

  const totalVenues = pagination?.totalVenues ?? 0;
  const totalPages = pagination?.totalPages ?? 0;
  const currentPage = pagination?.currentPage ?? page;

  // If deleting the last venue on a page makes that page invalid,
  // navigate to the last remaining page.
  useEffect(() => {
    if (!isLoading && totalPages > 0 && page > totalPages) {
      setPage(totalPages);
    }
  }, [isLoading, page, totalPages]);

  /* ---------------- Pagination display ---------------- */

  const startItem =
    totalVenues === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endItem = Math.min(
    currentPage * ITEMS_PER_PAGE,
    totalVenues,
  );

  const pages = useMemo<(number | string)[]>(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  }, [currentPage, totalPages]);

  /* ---------------- Handlers ---------------- */

  const handleViewOpen = (venue: Venue) => {
    setSelectedVenue(venue);
    setViewOpen(true);
  };

  const handleUpdateOpen = (venue: Venue) => {
    setSelectedVenue(venue);
    setUpdateOpen(true);
  };

  const handleDeleteVenue = (venue: Venue) => {
    setSelectedVenue(venue);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedVenue) return;

    deleteVenueMutation.mutate(selectedVenue._id, {
      onSuccess: () => {
        toast.success("Venue deleted successfully.");

        setDeleteOpen(false);
        setSelectedVenue(null);

        // Refresh the currently requested server page.
        refetch();
      },

      onError: (error) => {
        handleAxiosError(error);
      },
    });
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
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex h-[73px] items-center gap-6 border-b border-black/5 px-5"
            >
              <div className="h-10 w-10 animate-pulse rounded-lg bg-black/5" />
              <div className="h-4 w-40 animate-pulse rounded bg-black/5" />
              <div className="h-4 w-20 animate-pulse rounded bg-black/5" />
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
            Venue management
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-black">
            My Venues
          </h2>
        </div>

        <div className="rounded-2xl bg-white px-6 py-16 text-center">
          <p className="text-sm font-medium text-red-500">
            Unable to load your venues.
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
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-black/40 uppercase">
            Venue management
          </p>

          <div className="mt-2 flex items-center gap-3">
            <h2 className="text-2xl font-semibold tracking-tight text-black">
              My Venues
            </h2>

            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black/55">
              {totalVenues}
            </span>
          </div>

          <p className="mt-1.5 text-sm text-black/45">
            Manage your sports venues, availability and pricing.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setAddOpen(true)}
          className="h-10 rounded-full bg-black px-5 font-semibold text-white shadow-none hover:bg-black/85"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Venue
        </Button>
      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl bg-white">
        <div className="overflow-x-auto">
          <Table className="min-w-275">
            <TableHeader>
              <TableRow className="border-b border-black/5 bg-white">
                <TableHead className="h-12 pl-5 text-[11px] font-bold tracking-[0.12em] text-black/55 uppercase">
                  Venue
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
                  Facilities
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
              {venues.length > 0 ? (
                venues.map((venue: Venue) => (
                  <TableRow
                    key={venue._id}
                    className="hover:bg-cream/50 border-b border-black/5 transition-colors"
                  >
                    {/* VENUE */}
                    <TableCell className="py-4 pl-5">
                      <div className="flex items-center gap-3">
                        <div className="flex shrink-0 items-center">
                          {venue.images?.length > 0 ? (
                            venue.images.slice(0, 4).map((image, index) => (
                              <div
                                key={image?.publicId || image?.url || index}
                                className={`bg-cream relative h-10 w-10 overflow-hidden rounded-lg border-2 border-white shadow-sm ${
                                  index > 0 ? "-ml-2" : ""
                                }`}
                              >
                                <img
                                  src={image?.url}
                                  alt={`${venue.name} ${index + 1}`}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                                />
                              </div>
                            ))
                          ) : (
                            <div className="bg-cream flex h-10 w-10 items-center justify-center rounded-lg text-black/30">
                              <Building2 className="h-5 w-5" />
                            </div>
                          )}

                          {venue.images && venue.images.length > 4 && (
                            <div className="relative -ml-2 flex h-10 w-10 items-center justify-center rounded-lg border-2 border-white bg-black text-[11px] font-bold text-[#c8f451]">
                              +{venue.images.length - 4}
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-50 truncate text-sm font-semibold text-black">
                            {venue.name}
                          </p>

                          <p className="mt-1 max-w-50 truncate text-xs text-black/35">
                            {venue._id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* SPORT */}
                    <TableCell>
                      <span className="inline-flex rounded-full bg-[#c8f451] px-3 py-1 text-xs font-semibold text-black">
                        {venue.category}
                      </span>
                    </TableCell>

                    {/* LOCATION */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="bg-cream flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                          <MapPin className="h-3.5 w-3.5 text-black/55" />
                        </div>

                        <div>
                          <p className="text-sm text-black">
                            {venue.location?.city || "—"}
                          </p>

                          {venue.location?.state && (
                            <p className="mt-0.5 text-xs text-black/35">
                              {venue.location.state}
                            </p>
                          )}
                        </div>
                      </div>
                    </TableCell>

                    {/* PRICE */}
                    <TableCell>
                      <div className="whitespace-nowrap">
                        <span className="text-sm font-bold text-black">
                          PKR {Number(venue.pricePerHour).toLocaleString()}
                        </span>

                        <span className="ml-1 text-xs text-black/35">
                          /hr
                        </span>
                      </div>
                    </TableCell>

                    {/* FACILITIES */}
                    <TableCell>
                      <span className="text-sm text-black/50">
                        {venue.facilities?.length || 0} facilities
                      </span>
                    </TableCell>

                    {/* STATUS */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            venue.isActive ? "bg-[#c8f451]" : "bg-black/20"
                          }`}
                        />

                        <span
                          className={`text-xs font-semibold ${
                            venue.isActive ? "text-black/70" : "text-black/35"
                          }`}
                        >
                          {venue.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </TableCell>

                    {/* ACTIONS */}
                    <TableCell className="pr-5">
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewOpen(venue)}
                          className="bg-cream h-8 rounded-full px-3 text-xs font-semibold text-black/70 hover:bg-black hover:text-white"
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

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          disabled={deleteVenueMutation.isPending}
                          onClick={() => handleDeleteVenue(venue)}
                          className="h-8 w-8 rounded-full text-black/35 hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span className="sr-only">Delete venue</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-72">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="bg-cream flex h-12 w-12 items-center justify-center rounded-xl text-black/25">
                        <Building2 className="h-5 w-5" />
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-black">
                        No venues yet
                      </h3>

                      <p className="mt-1 max-w-xs text-xs leading-5 text-black/40">
                        Add your first venue to start managing your sports
                        facilities.
                      </p>

                      <Button
                        onClick={() => setAddOpen(true)}
                        className="mt-5 rounded-full bg-black px-4 text-xs font-semibold text-white hover:bg-black/85"
                      >
                        <Plus className="mr-2 h-3.5 w-3.5" />
                        Add Venue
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
      {totalVenues > 0 && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-black/40">
            Showing{" "}
            <span className="font-medium text-black/70">
              {startItem}-{endItem}
            </span>{" "}
            of{" "}
            <span className="font-medium text-black/70">
              {totalVenues}
            </span>{" "}
            venues
            {isFetching && (
              <span className="ml-2 text-black/35">Updating...</span>
            )}
          </p>

          {totalPages > 1 && (
            <Pagination className="mx-0 w-auto justify-end">
              <PaginationContent className="gap-1">
                {/* PREVIOUS */}
                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentPage <= 1 || isFetching}
                    onClick={() =>
                      setPage((current) => Math.max(1, current - 1))
                    }
                    className="hover:bg-cream size-8 rounded-full text-black/40 hover:text-black disabled:opacity-20"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                </PaginationItem>

                {/* PAGE NUMBERS */}
                {pages.map((item, index) => (
                  <PaginationItem key={`${item}-${index}`}>
                    {typeof item === "string" ? (
                      <span className="flex size-8 items-center justify-center text-xs text-black/30">
                        ...
                      </span>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={isFetching}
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
                ))}

                {/* NEXT */}
                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={currentPage >= totalPages || isFetching}
                    onClick={() =>
                      setPage((current) =>
                        Math.min(totalPages, current + 1),
                      )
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

      {/* DELETE CONFIRMATION */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="rounded-3xl border-black/10 bg-white ring-0">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-black">
              Delete venue?
            </AlertDialogTitle>

            <AlertDialogDescription className="leading-6 text-black/50">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-black">
                {selectedVenue?.name}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="border-black1 gap-2">
            <AlertDialogCancel
              disabled={deleteVenueMutation.isPending}
              className="bg-cream rounded-full border-black/10 text-black hover:bg-black/5"
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              disabled={deleteVenueMutation.isPending}
              onClick={(event) => {
                event.preventDefault();
                handleConfirmDelete();
              }}
              className="rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              {deleteVenueMutation.isPending ? "Deleting..." : "Delete Venue"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AddVenueDrawer open={addOpen} setOpen={setAddOpen} />

      <ViewVenueDrawer
        venue={selectedVenue}
        open={viewOpen}
        setOpen={setViewOpen}
      />

      <EditVenueDrawer
        venue={selectedVenue}
        open={updateOpen}
        setOpen={setUpdateOpen}
      />
    </section>
  );
}
