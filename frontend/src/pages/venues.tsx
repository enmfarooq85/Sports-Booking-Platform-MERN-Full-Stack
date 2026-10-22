import { useEffect, useState, type ReactNode } from "react";
import { Check, ChevronDown, MapPin, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Slider } from "@/components/ui/slider";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import VenueCard from "@/components/venue-card";

import { useAllVenues, useAllVenuesFilters } from "@/api/queries/all/venues";

import type { Venue } from "@/types/vendor/venue";

/* ============================================================
   CONSTANTS
============================================================ */

const ITEMS_PER_PAGE = 6;

const DEFAULT_PRICE_MIN = 0;
const DEFAULT_PRICE_MAX = 5000;

type PriceRange = {
  min: number;
  max: number;
};

type VenueFilterOptions = {
  locations: string[];
  categories: string[];
  priceRange: PriceRange;
};

/* ============================================================
   PAGE
============================================================ */

export default function VenuesPage() {
  /* ==========================================================
     FILTER OPTIONS FROM SERVER
  ========================================================== */

  const {
    data: filterOptionsData,
    isLoading: isFilterOptionsLoading,
    isError: isFilterOptionsError,
  } = useAllVenuesFilters();

  const filterOptions: VenueFilterOptions = {
    locations: filterOptionsData?.data?.locations ?? [],
    categories: filterOptionsData?.data?.categories ?? [],
    priceRange: {
      min: filterOptionsData?.data?.priceRange?.min ?? DEFAULT_PRICE_MIN,
      max: filterOptionsData?.data?.priceRange?.max ?? DEFAULT_PRICE_MAX,
    },
  };

  const { locations, categories, priceRange: serverPriceRange } = filterOptions;

  const [location, setLocation] = useState<string>("all");

  const [category, setCategory] = useState<string>("all");

  const [priceRange, setPriceRange] = useState<[number, number]>([
    serverPriceRange.min,
    serverPriceRange.max,
  ]);

  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    if (!filterOptionsData?.data?.priceRange) {
      return;
    }

    const { min, max } = filterOptionsData.data.priceRange;

    setPriceRange((currentRange) => {
      const currentMin = currentRange[0];
      const currentMax = currentRange[1];

      const isStillDefaultRange =
        currentMin === DEFAULT_PRICE_MIN && currentMax === DEFAULT_PRICE_MAX;

      if (isStillDefaultRange) {
        return [min, max];
      }

      return currentRange;
    });
  }, [filterOptionsData]);

  /* ==========================================================
     FETCH VENUES
  ========================================================== */

  const { data, isLoading, isFetching, isError, error, refetch } = useAllVenues(
    {
      page: currentPage,
      limit: ITEMS_PER_PAGE,
      location: location === "all" ? "" : location,
      category: category === "all" ? "" : category,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
    }
  );

  /* ==========================================================
     API DATA
  ========================================================== */

  const venues: Venue[] = data?.data ?? [];

  const totalVenues = data?.pagination?.totalVenues ?? 0;

  const totalPages = Math.max(1, data?.pagination?.totalPages ?? 1);

  /* ==========================================================
     ACTIVE FILTERS
  ========================================================== */

  const isPriceFiltered =
    priceRange[0] !== serverPriceRange.min ||
    priceRange[1] !== serverPriceRange.max;

  const activeFilterCount =
    (location !== "all" ? 1 : 0) +
    (category !== "all" ? 1 : 0) +
    (isPriceFiltered ? 1 : 0);

  /* ==========================================================
     RESET PAGE WHEN FILTERS CHANGE
  ========================================================== */

  useEffect(() => {
    setCurrentPage(1);
  }, [location, category, priceRange]);

  /* ==========================================================
     RESET FILTERS
  ========================================================== */

  const resetFilters = () => {
    setLocation("all");
    setCategory("all");

    setPriceRange([serverPriceRange.min, serverPriceRange.max]);

    setCurrentPage(1);
  };

  /* ==========================================================
     ERROR FOR FILTER OPTIONS
  ========================================================== */

  if (isFilterOptionsError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f3f1e9] px-5">
        <div className="text-center">
          <h1 className="text-2xl font-black">Failed to load filters</h1>

          <p className="mt-2 text-sm text-black/50">
            We couldn't load the venue filter options.
          </p>
        </div>
      </main>
    );
  }

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <main className="min-h-screen bg-[#f3f1e9] text-black">
      {/* ======================================================
          HERO
      ====================================================== */}

      <section className="border-b border-white/10 bg-black text-white">
        <div className="mx-auto max-w-350 px-5 pt-8 pb-10 sm:px-8 lg:px-12 lg:pb-14">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <h1 className="max-w-3xl text-5xl leading-[0.88] font-black tracking-[-0.055em] uppercase sm:text-6xl lg:text-7xl">
                Find your
                <br />
                <span>place to play.</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-6 sm:text-base">
                Discover courts, grounds and sports facilities near you. Compare
                prices, facilities and availability before you book.
              </p>
            </div>

            {/* Venue count */}

            <div className="hidden lg:block">
              <p className="text-right text-xs tracking-[0.2em] uppercase">
                <span className="text-lime1 font-black">{totalVenues}</span>{" "}
                venues
                <br />
                <span>available</span>
              </p>
            </div>
          </div>

          {/* ==================================================
              LOCATION SELECT
          ================================================== */}

          <div className="bg-cream mt-9 flex items-center rounded-3xl border border-white/10 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.2)]">
            <div className="flex w-full items-center">
              <MapPin size={18} className="mr-2 ml-4 text-black/40" />

              <Select
                value={location.toUpperCase()}
                onValueChange={(value) => {
                  setLocation(value);
                }}
                disabled={isFilterOptionsLoading}
              >
                <SelectTrigger className="h-12 w-full border-0 bg-transparent px-2 text-sm text-black shadow-none focus:ring-0">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>

                <SelectContent className="border-white/10 bg-black text-white">
                  <SelectItem value="all">All locations</SelectItem>

                  {locations.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          RESULTS
      ====================================================== */}

      <section
        id="venue-results"
        className="mx-auto max-w-350 px-5 py-10 sm:px-8 lg:px-12 lg:py-14"
      >
        <div className="grid gap-10 lg:grid-cols-[230px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-sm font-black tracking-[0.15em] uppercase">
                  Filters
                </h2>

                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-semibold text-black/40 transition-colors hover:text-black"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <FilterPanel
                locations={locations}
                categories={categories}
                location={location}
                setLocation={setLocation}
                category={category}
                setCategory={setCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                priceLimits={serverPriceRange}
                disabled={isFilterOptionsLoading}
              />
            </div>
          </aside>

          <div>
            <div className="mb-7 lg:hidden">
              <Sheet>
                <SheetTrigger className="h-11 cursor-pointer justify-between rounded-full border border-black/10 bg-white px-4 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white">
                  <span className="flex items-center justify-center gap-2">
                    <SlidersHorizontal size={16} />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="bg-lime1 ml-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-black">
                        {activeFilterCount}
                      </span>
                    )}
                    <ChevronDown size={16} />
                  </span>
                </SheetTrigger>

                <SheetContent
                  side="left"
                  className="w-85 overflow-y-auto bg-[#f3f1e9] p-0"
                >
                  <SheetHeader className="border-b border-black/10 px-6 py-5">
                    <SheetTitle className="text-left text-xl font-black">
                      Filters
                    </SheetTitle>
                  </SheetHeader>

                  <div className="px-6 py-7">
                    <FilterPanel
                      locations={locations}
                      categories={categories}
                      location={location}
                      setLocation={setLocation}
                      category={category}
                      setCategory={setCategory}
                      priceRange={priceRange}
                      setPriceRange={setPriceRange}
                      priceLimits={serverPriceRange}
                      disabled={isFilterOptionsLoading}
                    />

                    <Button
                      type="button"
                      onClick={resetFilters}
                      variant="outline"
                      className="mt-8 w-full rounded-full border-black/15 bg-transparent hover:bg-black hover:text-white"
                    >
                      Reset filters
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* ==================================================
                TOOLBAR
            ================================================== */}

            <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-1 text-[10px] font-bold tracking-[0.2em] text-black/35 uppercase">
                  Available venues
                </p>

                <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                  {isLoading
                    ? "Loading..."
                    : `${totalVenues} ${
                        totalVenues === 1 ? "venue" : "venues"
                      }`}
                </h2>
              </div>

              {/* ==================================================
                  SORT
              ================================================== */}
            </div>

            {/* ==================================================
                ERROR
            ================================================== */}

            {isError && (
              <ErrorState
                message={
                  error instanceof Error
                    ? error.message
                    : "Failed to load venues."
                }
                onRetry={refetch}
              />
            )}

            {/* ==================================================
                LOADING
            ================================================== */}

            {isLoading && <VenueGridSkeleton />}

            {/* ==================================================
                VENUES
            ================================================== */}

            {!isLoading && !isError && venues.length > 0 && (
              <>
                <div
                  className={`grid gap-5 transition-opacity sm:grid-cols-2 xl:grid-cols-3 ${
                    isFetching ? "opacity-60" : "opacity-100"
                  }`}
                >
                  {venues.map((venue) => (
                    <VenueCard
                      key={venue._id}
                      _id={venue._id}
                      image={venue.images?.[0]?.url ?? ""}
                      name={venue.name}
                      category={venue.category}
                      location={venue.location?.city ?? ""}
                      price={venue.pricePerHour ?? 0}
                      facilities={venue.facilities ?? []}
                      venue={venue}
                    />
                  ))}
                </div>

                {/* ==================================================
                      PAGINATION
                  ================================================== */}

                {totalPages > 1 && (
                  <VenuePagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                )}
              </>
            )}

            {/* ==================================================
                EMPTY
            ================================================== */}

            {!isLoading && !isError && venues.length === 0 && (
              <EmptyState onReset={resetFilters} />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

/* ============================================================
   FILTER PANEL
============================================================ */

type FilterPanelProps = {
  locations: string[];
  categories: string[];
  location: string;
  setLocation: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  priceRange: number[];
  setPriceRange: (value: number[]) => void;
  priceLimits: PriceRange;
  disabled?: boolean;
};

function FilterPanel({
  locations,
  categories,
  location,
  setLocation,
  category,
  setCategory,
  priceRange,
  setPriceRange,
  priceLimits,
  disabled = false,
}: FilterPanelProps) {
  return (
    <div className="space-y-7 rounded-2xl bg-white p-4">
      {/* ======================================================
          LOCATION
      ====================================================== */}

      <FilterGroup title="Location">
        <FilterOption
          active={location === "all"}
          onClick={() => setLocation("all")}
          disabled={disabled}
        >
          All locations
        </FilterOption>

        {locations.map((city) => (
          <FilterOption
            key={city}
            active={location === city}
            onClick={() => setLocation(city)}
            disabled={disabled}
          >
            {city}
          </FilterOption>
        ))}
      </FilterGroup>

      {/* ======================================================
          SPORT
      ====================================================== */}

      <FilterGroup title="Sport">
        <FilterOption
          active={category === "all"}
          onClick={() => setCategory("all")}
          disabled={disabled}
        >
          All sports
        </FilterOption>

        {categories.map((item) => (
          <FilterOption
            key={item}
            active={category === item}
            onClick={() => setCategory(item)}
            disabled={disabled}
          >
            {item}
          </FilterOption>
        ))}
      </FilterGroup>

      {/* ======================================================
          PRICE
      ====================================================== */}

      <FilterGroup title="Price per hour">
        <div className="mb-5 flex justify-between text-xs font-semibold">
          <span>Rs {priceRange[0].toLocaleString()}</span>

          <span>Rs {priceRange[1].toLocaleString()}</span>
        </div>

        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={priceLimits.min}
          max={priceLimits.max}
          step={300}
          disabled={disabled || priceLimits.min === priceLimits.max}
          className="[&_[data-slot=slider-range]]:bg-lime1 [&_[data-slot=slider-thumb]]:bg-lime1 [&_[data-slot=slider-thumb]]:border-black"
        />

        <div className="mt-2 flex justify-between text-[10px] text-black/30">
          <span>Rs {priceLimits.min.toLocaleString()}</span>

          <span>Rs {priceLimits.max.toLocaleString()}</span>
        </div>
      </FilterGroup>
    </div>
  );
}

/* ============================================================
   FILTER GROUP
============================================================ */

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-[10px] font-bold tracking-[0.2em] text-black/35 uppercase">
        {title}
      </h3>

      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

/* ============================================================
   FILTER OPTION
============================================================ */

function FilterOption({
  children,
  active,
  onClick,
  disabled = false,
}: {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      disabled={disabled}
      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
        disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"
      } ${
        active
          ? "bg-black font-semibold text-white"
          : "text-black/55 hover:bg-black/5 hover:text-black"
      }`}
    >
      {children}

      {active && (
        <span className="bg-lime1 flex h-5 w-5 items-center justify-center rounded-full">
          <Check size={13} strokeWidth={2.5} className="text-black" />
        </span>
      )}
    </button>
  );
}

/* ============================================================
   PAGINATION
============================================================ */

function VenuePagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const getPages = (): Array<number | "ellipsis"> => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, "ellipsis", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "ellipsis",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "ellipsis",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "ellipsis",
      totalPages,
    ];
  };

  const pages = getPages();

  return (
    <Pagination className="mt-10">
      <PaginationContent>
        {/* Previous */}

        <PaginationItem>
          <PaginationPrevious
            href="#"
            aria-label="Previous page"
            onClick={(event) => {
              event.preventDefault();

              if (currentPage > 1) {
                onPageChange(currentPage - 1);
              }
            }}
            aria-disabled={currentPage === 1}
            className={
              currentPage === 1
                ? "pointer-events-none opacity-30 [&>span]:hidden"
                : "cursor-pointer [&>span]:hidden"
            }
          />
        </PaginationItem>

        {/* Pages */}

        {pages.map((page, index) => {
          if (page === "ellipsis") {
            return (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            );
          }

          return (
            <PaginationItem key={page}>
              <PaginationLink
                href="#"
                isActive={currentPage === page}
                onClick={(event) => {
                  event.preventDefault();
                  onPageChange(page);
                }}
                className={
                  currentPage === page
                    ? "rounded-full bg-black text-white hover:bg-black hover:text-white"
                    : "cursor-pointer"
                }
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        {/* Next */}

        <PaginationItem>
          <PaginationNext
            aria-label="Next page"
            href="#"
            onClick={(event) => {
              event.preventDefault();

              if (currentPage < totalPages) {
                onPageChange(currentPage + 1);
              }
            }}
            aria-disabled={currentPage === totalPages}
            className={
              currentPage === totalPages
                ? "pointer-events-none opacity-30 [&>span]:hidden"
                : "cursor-pointer [&>span]:hidden"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

/* ============================================================
   EMPTY STATE
============================================================ */

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex min-h-105 flex-col items-center justify-center rounded-[22px] border border-dashed border-black/10 bg-white px-6 text-center">
      <div className="bg-lime1 mb-5 flex h-14 w-14 items-center justify-center rounded-full">
        <SlidersHorizontal size={20} className="text-black" />
      </div>

      <h3 className="text-xl font-black">No venues found</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-black/45">
        We couldn't find venues matching your current filters. Try broadening
        your search.
      </p>

      <Button
        type="button"
        onClick={onReset}
        className="hover:bg-lime1 mt-6 rounded-full bg-black px-6 text-sm font-semibold text-white hover:text-black"
      >
        Reset filters
      </Button>
    </div>
  );
}

/* ============================================================
   ERROR STATE
============================================================ */

function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex min-h-105 flex-col items-center justify-center rounded-[22px] border border-black/10 bg-white px-6 text-center">
      <h3 className="text-xl font-black">Something went wrong</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-black/45">{message}</p>

      <Button
        type="button"
        onClick={onRetry}
        className="hover:bg-lime1 mt-6 rounded-full bg-black px-6 text-sm font-semibold text-white hover:text-black"
      >
        Try again
      </Button>
    </div>
  );
}

/* ============================================================
   SKELETON
============================================================ */

function VenueGridSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({
        length: ITEMS_PER_PAGE,
      }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[22px] border border-black/5 bg-white"
        >
          <div className="aspect-4/3 animate-pulse bg-black/5" />

          <div className="space-y-3 p-5">
            <div className="h-4 w-2/3 animate-pulse rounded bg-black/5" />

            <div className="h-3 w-1/2 animate-pulse rounded bg-black/5" />

            <div className="h-3 w-1/3 animate-pulse rounded bg-black/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
