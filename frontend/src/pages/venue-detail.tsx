import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { Venue } from "@/types/vendor/venue";

import { useUserCreateBooking } from "@/api/mutations/user/booking";
import { toast } from "sonner";
import { handleAxiosError } from "@/api/axios/axios-error";
import { ButtonComp } from "@/components/button";
import Footer from "@/components/footer";

const REVIEWS = [
  {
    id: 1,
    name: "Ahmed Khan",
    date: "2 days ago",
    rating: 5,
    text: "Great venue with a really good playing surface. Everything was clean and well maintained.",
  },
  {
    id: 2,
    name: "Usman Ali",
    date: "1 week ago",
    rating: 4,
    text: "Good experience overall. The location is easy to find and the staff was helpful.",
  },
];

const DAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

type DayName = (typeof DAYS)[number];

function formatTime(time: string) {
  const [hourString, minute] = time.split(":");
  const hour = Number(hourString);

  const suffix = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${String(formattedHour).padStart(2, "0")}:${minute} ${suffix}`;
}

function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
}

function minutesToTime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function getDayName(date: Date): DayName {
  return DAYS[date.getDay()];
}

export default function VenueDetailPage() {
  const location = useLocation();

  const venue = location.state?.venue as Venue | undefined;

  const { mutate: createBooking, isPending } = useUserCreateBooking();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );

  const [selectedStartTime, setSelectedStartTime] = useState<string>("");
  const [selectedEndTime, setSelectedEndTime] = useState<string>("");
  const [isFavorite, setIsFavorite] = useState(false);

  const images = useMemo(() => {
    return venue?.images?.map((image) => image.url).filter(Boolean) ?? [];
  }, [venue]);

  const selectedDayHours = useMemo(() => {
    if (!venue || !selectedDate) return null;

    const day = getDayName(selectedDate);

    return venue.operatingHours?.[day] ?? null;
  }, [venue, selectedDate]);

  const availableStartTimes = useMemo(() => {
    if (!selectedDayHours?.isOpen) {
      return [];
    }

    if (!selectedDayHours.openTime || !selectedDayHours.closeTime) {
      return [];
    }

    const openMinutes = timeToMinutes(selectedDayHours.openTime);
    let closeMinutes = timeToMinutes(selectedDayHours.closeTime);

    if (closeMinutes === 0) {
      closeMinutes = 24 * 60;
    }

    const slotDuration = venue?.bookingSettings?.slotDuration ?? 60;
    const maxDuration = venue?.bookingSettings?.maxBookingDuration ?? 180;

    const times: string[] = [];

    for (
      let minutes = openMinutes;
      minutes < closeMinutes;
      minutes += slotDuration
    ) {
      // There must be enough time for at least one slot.
      if (minutes + slotDuration <= closeMinutes) {
        // Also make sure max booking duration can fit.
        if (minutes + Math.min(slotDuration, maxDuration) <= closeMinutes) {
          times.push(minutesToTime(minutes));
        }
      }
    }

    return times;
  }, [selectedDayHours, venue]);

  const availableEndTimes = useMemo(() => {
    if (!selectedDayHours?.isOpen) {
      return [];
    }

    if (!selectedDayHours.openTime || !selectedDayHours.closeTime) {
      return [];
    }

    if (!selectedStartTime) {
      return [];
    }

    const startMinutes = timeToMinutes(selectedStartTime);
    let closeMinutes = timeToMinutes(selectedDayHours.closeTime);

    if (closeMinutes === 0) {
      closeMinutes = 24 * 60;
    }

    const slotDuration = venue?.bookingSettings?.slotDuration ?? 60;
    const maxDuration = venue?.bookingSettings?.maxBookingDuration ?? 180;
    const minDuration = venue?.bookingSettings?.minBookingDuration ?? 60;

    const times: string[] = [];

    const minimumEnd = startMinutes + minDuration;

    const maximumEnd = Math.min(startMinutes + maxDuration, closeMinutes);

    for (
      let minutes = minimumEnd;
      minutes <= maximumEnd;
      minutes += slotDuration
    ) {
      times.push(minutesToTime(minutes));
    }

    return times;
  }, [selectedDayHours, selectedStartTime, venue]);

  /* ============================================================
     DURATION
  ============================================================ */

  const duration = useMemo(() => {
    if (!selectedStartTime || !selectedEndTime) {
      return 0;
    }

    const start = timeToMinutes(selectedStartTime);
    const end = timeToMinutes(selectedEndTime);

    return (end - start) / 60;
  }, [selectedStartTime, selectedEndTime]);

  const totalAmount = useMemo(() => {
    const price = venue?.pricePerHour ?? 0;

    return price * duration;
  }, [venue, duration]);

  /* ============================================================
     DATE CHANGE
  ============================================================ */

  const handleDateChange = (date: Date | undefined) => {
    setSelectedDate(date);

    // Reset time when date changes.
    setSelectedStartTime("");
    setSelectedEndTime("");
  };

  /* ============================================================
     START TIME CHANGE
  ============================================================ */

  const handleStartTimeChange = (time: string) => {
    setSelectedStartTime(time);
    setSelectedEndTime("");
  };

  const handleCreateBooking = () => {
    if (!selectedDate) {
      toast.error("Please select a booking date.");
      return;
    }

    if (!selectedStartTime || !selectedEndTime) {
      toast.error("Please select a start and end time.");
      return;
    }

    if (!venue?._id) {
      toast.error("Venue information is missing.");
      return;
    }

    const bookingDate = [
      selectedDate.getFullYear(),
      String(selectedDate.getMonth() + 1).padStart(2, "0"),
      String(selectedDate.getDate()).padStart(2, "0"),
    ].join("-");

    createBooking(
      {
        venueId: venue._id,
        bookingDate,
        startTime: selectedStartTime,
        endTime: selectedEndTime,
      },
      {
        onSuccess: () => {
          toast.success("Booking created successfully.");
        },

        onError: (error) => {
          handleAxiosError(error);
        },
      }
    );
  };

  if (!venue) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f3f1e9] px-6 text-black">
        <div className="text-center">
          <div className="bg-lime1 mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full">
            <MapPin size={22} />
          </div>

          <h1 className="text-2xl font-black">Venue not found</h1>

          <p className="mt-2 text-sm text-black/45">
            This venue information is no longer available.
          </p>

          <Button className="hover:bg-lime1 mt-6 rounded-full bg-black px-6 text-white hover:text-black">
            <Link to="/venues">
              <ArrowLeft size={15} className="mr-2" />
              Back to venues
            </Link>
          </Button>
        </div>
      </main>
    );
  }

  const price = venue.pricePerHour ?? 0;

  return (
    <main className="min-h-screen bg-[#f3f1e9] text-black">
      {/* ============================================================
          NAVIGATION
      ============================================================ */}

      <div className="bg-black text-white">
        <div className="mx-auto flex max-w-350 items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <Link
            to="/venues"
            className="group flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase transition-colors"
          >
            <ArrowLeft size={15} />
            Back to venues
          </Link>

          <div className="hidden items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase sm:flex">
            <span className="bg-lime1 h-2 w-2 rounded-full" />
            Venue details
          </div>
        </div>
      </div>

      {/* ============================================================
          HEADER
      ============================================================ */}

      <section className="mx-auto max-w-350 px-5 pt-8 sm:px-8 lg:px-12 lg:pt-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-black px-3 py-1.5 font-semibold text-white">
                {venue.category}
              </span>

              {venue.isApproved && (
                <span className="flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 font-semibold">
                  <span className="bg-lime1 h-1.5 w-1.5 rounded-full" />
                  Verified venue
                </span>
              )}
            </div>

            <h1 className="max-w-4xl text-4xl leading-[0.9] font-black tracking-[-0.05em] uppercase sm:text-5xl lg:text-7xl">
              {venue.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-black/50">
              <span className="flex items-center gap-2">
                <MapPin size={15} />

                {venue.location?.city}

                {venue.location?.state ? `, ${venue.location.state}` : ""}
              </span>

              <span className="flex items-center gap-2">
                <Star size={15} className="fill-current" />

                <strong className="text-black">4.7</strong>

                <span>(128 reviews)</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsFavorite((current) => !current)}
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all ${
              isFavorite
                ? "text-lime1 border-black bg-black"
                : "border-black/10 bg-white text-black hover:border-black"
            }`}
          >
            <Heart size={18} className={isFavorite ? "fill-current" : ""} />
          </button>
        </div>
      </section>

      {/* ============================================================
          GALLERY
      ============================================================ */}

      <section className="mx-auto mt-8 max-w-350 px-5 sm:px-8 lg:px-12">
        <div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] bg-black/5 lg:aspect-[1.65/1]">
            {images.length > 0 ? (
              <img
                src={images[selectedImage]}
                alt={venue.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-black/30">
                No image available
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImage((current) =>
                      current === 0 ? images.length - 1 : current - 1
                    )
                  }
                  className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedImage((current) =>
                      current === images.length - 1 ? 0 : current + 1
                    )
                  }
                  className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          MAIN CONTENT
      ============================================================ */}

      <section className="mx-auto max-w-350 px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_390px]">
          {/* ========================================================
              LEFT
          ======================================================== */}

          <div>
            {/* ABOUT */}

            <section>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-black/35 uppercase">
                <span className="bg-lime1 h-1.5 w-1.5 rounded-full" />
                About the venue
              </p>

              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Everything you need
                <br />
                <span className="text-black/25">to play.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-black/55 sm:text-base">
                {venue.description}
              </p>
            </section>

            <Separator className="my-10 bg-black/10" />

            {/* VENUE INFORMATION */}

            <section>
              <p className="mb-5 text-[10px] font-bold tracking-[0.22em] text-black/35 uppercase">
                Venue information
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <InfoCard
                  icon={<MapPin size={18} />}
                  label="Location"
                  value={`${venue.location?.city ?? "Unknown"}, ${
                    venue.location?.country ?? "Pakistan"
                  }`}
                />

                <InfoCard
                  icon={<Clock3 size={18} />}
                  label="Opening hours"
                  value={
                    selectedDayHours?.isOpen
                      ? `${formatTime(
                          selectedDayHours.openTime!
                        )} — ${formatTime(selectedDayHours.closeTime!)}`
                      : "Closed today"
                  }
                />

                <InfoCard
                  icon={<CalendarDays size={18} />}
                  label="Slot duration"
                  value={`${venue.bookingSettings?.slotDuration ?? 60} minutes`}
                />

                <InfoCard
                  icon={<ShieldCheck size={18} />}
                  label="Status"
                  value={venue.isActive ? "Active venue" : "Currently inactive"}
                />
              </div>
            </section>

            <Separator className="my-10 bg-black/10" />

            {/* FACILITIES */}

            <section>
              <p className="mb-5 text-[10px] font-bold tracking-[0.22em] text-black/35 uppercase">
                Facilities
              </p>

              {venue.facilities?.length ? (
                <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
                  {venue.facilities.map((facility) => (
                    <div
                      key={facility}
                      className="flex items-center gap-3 text-sm text-black/65"
                    >
                      <span className="bg-lime1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                        <Check size={13} />
                      </span>

                      {facility}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-black/40">No facilities listed.</p>
              )}
            </section>

            <Separator className="my-10 bg-black/10" />

            {/* REVIEWS */}

            <section>
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-3 text-[10px] font-bold tracking-[0.22em] text-black/35 uppercase">
                    Player feedback
                  </p>

                  <h2 className="text-3xl font-black tracking-tight">
                    Reviews
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-4xl font-black">4.7</div>

                  <div>
                    <div className="flex gap-0.5">
                      {Array.from({
                        length: 5,
                      }).map((_, index) => (
                        <Star key={index} size={14} className="fill-current" />
                      ))}
                    </div>

                    <p className="mt-1 text-xs text-black/40">
                      Based on 128 reviews
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                {REVIEWS.map((review) => (
                  <div key={review.id}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-xs font-black text-white">
                          {review.name
                            .split(" ")
                            .map((name) => name[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-bold">{review.name}</p>

                          <p className="mt-0.5 text-xs text-black/35">
                            {review.date}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-0.5">
                        {Array.from({
                          length: 5,
                        }).map((_, index) => (
                          <Star
                            key={index}
                            size={12}
                            className={
                              index < review.rating
                                ? "fill-current"
                                : "text-black/15"
                            }
                          />
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-black/55">
                      {review.text}
                    </p>

                    {review.id !== REVIEWS.length && (
                      <Separator className="mt-6 bg-black/10" />
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
          <aside>
            <div className="sticky top-24 rounded-[26px] bg-black p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] sm:p-7">
              {/* PRICE */}

              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-white/35 uppercase">
                    Book this venue
                  </p>

                  <div className="mt-2 flex items-end gap-2">
                    <span className="text-4xl font-black">
                      Rs {price.toLocaleString()}
                    </span>

                    <span className="mb-1.5 text-xs text-white/40">/ hour</span>
                  </div>
                </div>

                <div className="bg-lime1 flex h-9 w-9 items-center justify-center rounded-full text-black">
                  <CalendarDays size={16} />
                </div>
              </div>

              <Separator className="my-6 bg-white/10" />

              {/* DATE */}

              <div>
                <label className="mb-3 block text-[10px] font-bold tracking-[0.18em] text-white/40 uppercase">
                  Select date
                </label>

                <div className="overflow-hidden rounded-2xl bg-white text-black">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateChange}
                    disabled={{
                      before: new Date(),
                    }}
                    className="w-full"
                  />
                </div>
              </div>

              {/* OPENING HOURS */}

              {selectedDayHours && (
                <div className="mt-4 rounded-xl bg-white/5 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/40">
                      {getDayName(selectedDate ?? new Date()).replace(
                        /^\w/,
                        (letter) => letter.toUpperCase()
                      )}
                    </span>

                    <span
                      className={`text-xs font-semibold ${
                        selectedDayHours.isOpen ? "text-lime1" : "text-red-300"
                      }`}
                    >
                      {selectedDayHours.isOpen
                        ? `${formatTime(
                            selectedDayHours.openTime!
                          )} — ${formatTime(selectedDayHours.closeTime!)}`
                        : "Closed"}
                    </span>
                  </div>
                </div>
              )}

              {/* START TIME */}

              <div className="mt-6">
                <label className="mb-3 block text-[10px] font-bold tracking-[0.18em] text-white/40 uppercase">
                  Start time
                </label>

                <Select
                  value={selectedStartTime}
                  onValueChange={handleStartTimeChange}
                  disabled={availableStartTimes.length === 0}
                >
                  <SelectTrigger className="h-12 w-full rounded-xl border-white/10 bg-white/10 text-sm text-white focus:ring-0">
                    <Clock3 size={15} className="mr-2 text-white/40" />

                    <SelectValue placeholder="Choose start time" />
                  </SelectTrigger>

                  <SelectContent className="bg-black text-white">
                    {availableStartTimes.map((time) => (
                      <SelectItem key={time} value={time}>
                        {formatTime(time)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* END TIME */}

              <div className="mt-6">
                <label className="mb-3 block text-[10px] font-bold tracking-[0.18em] text-white/40 uppercase">
                  End time
                </label>

                <Select
                  value={selectedEndTime}
                  onValueChange={setSelectedEndTime}
                  disabled={
                    !selectedStartTime || availableEndTimes.length === 0
                  }
                >
                  <SelectTrigger className="h-12 w-full rounded-xl border-white/10 bg-white/10 text-sm text-white focus:ring-0">
                    <Clock3 size={15} className="mr-2 text-white/40" />

                    <SelectValue placeholder="Choose end time" />
                  </SelectTrigger>

                  <SelectContent className="bg-black text-white">
                    {availableEndTimes.map((time) => (
                      <SelectItem key={time} value={time}>
                        {formatTime(time)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-7 rounded-2xl bg-white/5 p-4">
                <div className="flex justify-between text-xs text-white/45">
                  <span>Venue</span>

                  <span className="max-w-35 truncate text-right text-white/70">
                    {venue.name}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-xs text-white/45">
                  <span>Date</span>

                  <span className="text-white/70">
                    {selectedDate
                      ? selectedDate.toLocaleDateString("en-PK", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "Select date"}
                  </span>
                </div>

                <div className="mt-3 flex justify-between text-xs text-white/45">
                  <span>Time</span>

                  <span className="text-white/70">
                    {selectedStartTime && selectedEndTime
                      ? `${formatTime(selectedStartTime)} — ${formatTime(
                          selectedEndTime
                        )}`
                      : "Select time"}
                  </span>
                </div>

                {duration > 0 && (
                  <div className="mt-3 flex justify-between text-xs text-white/45">
                    <span>Duration</span>

                    <span className="text-white/70">
                      {duration} {duration === 1 ? "hour" : "hours"}
                    </span>
                  </div>
                )}

                <Separator className="my-4 bg-white/10" />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Total</span>

                  <span className="text-xl font-black">
                    Rs {totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <ButtonComp
                  onClick={handleCreateBooking}
                  type="button"
                  disabled={isPending}
                  buttonClassName="bg-lime1 text-black "
                >
                  {isPending ? "Creating booking..." : "Continue to booking"}
                </ButtonComp>
              </div>

              <p className="mt-4 text-center text-[10px] leading-5 text-white/80">
                No payment is taken yet. You'll review your booking before
                confirming.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}

/* ============================================================
   INFO CARD
============================================================ */

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5">
      <div className="bg-lime1 mb-4 flex h-9 w-9 items-center justify-center rounded-full">
        {icon}
      </div>

      <p className="text-[10px] font-bold tracking-[0.18em] text-black/30 uppercase">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-black/75">{value}</p>
    </div>
  );
}
