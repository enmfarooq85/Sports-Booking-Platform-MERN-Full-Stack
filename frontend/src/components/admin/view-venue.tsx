import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Settings2,
  Tag,
  UserRound,
  Users,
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
import type { AdminVenue } from "@/types/admin/venue";
export default function AdminViewVenueDrawer({
  venue,
  open,
  setOpen,
}: {
  venue: AdminVenue | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  if (!venue) return null;
  const formattedCreatedAt = new Date(venue.createdAt).toLocaleString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  const formattedUpdatedAt = new Date(venue.updatedAt).toLocaleString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  const facilities = venue.facilities ?? [];
  const operatingHours = venue.operatingHours;
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {" "}
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-xl"
      >
        {" "}
        {/* HEADER */}{" "}
        <SheetHeader className="bg-cream border-b border-black/10 px-6 py-5">
          {" "}
          <div className="flex items-center gap-3">
            {" "}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-white">
              {" "}
              <Settings2 className="h-4 w-4" />{" "}
            </div>{" "}
            <div>
              {" "}
              <SheetTitle className="text-lg font-semibold text-black">
                {" "}
                Venue Details{" "}
              </SheetTitle>{" "}
              <SheetDescription className="mt-0.5 text-xs text-black/40">
                {" "}
                Complete information about this venue{" "}
              </SheetDescription>{" "}
            </div>{" "}
          </div>{" "}
        </SheetHeader>{" "}
        {/* CONTENT */}{" "}
        <div className="h-[calc(100vh-100px)] overflow-y-auto">
          {" "}
          <div className="space-y-6 p-6">
            {" "}
            {/* IMAGES */}{" "}
            <div className="space-y-3">
              {" "}
              <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-white">
                {" "}
                {venue.images?.length > 0 ? (
                  <img
                    src={venue.images[0]?.url}
                    alt={venue.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2">
                    {" "}
                    <Settings2 className="h-9 w-9 text-black/15" />{" "}
                    <span className="text-xs text-black/35">
                      {" "}
                      No venue image{" "}
                    </span>{" "}
                  </div>
                )}{" "}
                <div className="absolute bottom-4 left-4 rounded-full bg-[#c8f451] px-3 py-1.5 text-xs font-semibold text-black">
                  {" "}
                  {venue.category}{" "}
                </div>{" "}
                {venue.images && venue.images.length > 1 && (
                  <div className="absolute right-4 bottom-4 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white">
                    {" "}
                    {venue.images.length} Photos{" "}
                  </div>
                )}{" "}
              </div>{" "}
              {/* THUMBNAILS */}{" "}
              {venue.images && venue.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {" "}
                  {venue.images.map((image, index) => (
                    <div
                      key={image?.publicId || image?.url || index}
                      className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white"
                    >
                      {" "}
                      <img
                        src={image?.url}
                        alt={`${venue.name} ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />{" "}
                    </div>
                  ))}{" "}
                </div>
              )}{" "}
            </div>{" "}
            {/* TITLE + STATUS */}{" "}
            <div>
              {" "}
              <div className="flex items-start justify-between gap-4">
                {" "}
                <div className="min-w-0">
                  {" "}
                  <h2 className="text-xl font-bold tracking-tight text-black">
                    {" "}
                    {venue.name}{" "}
                  </h2>{" "}
                  <p className="mt-1 truncate text-xs text-black/35">
                    {" "}
                    ID: {venue._id}{" "}
                  </p>{" "}
                </div>{" "}
                <div
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${venue.isActive ? "bg-[#c8f451] text-black" : "bg-black/5 text-black/40"}`}
                >
                  {" "}
                  {venue.isActive ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5" />
                  )}{" "}
                  {venue.isActive ? "Active" : "Inactive"}{" "}
                </div>{" "}
              </div>{" "}
              <p className="mt-4 text-sm leading-6 text-black/55">
                {" "}
                {venue.description || "No description available."}{" "}
              </p>{" "}
            </div>{" "}
            <Separator className="bg-black/10" /> {/* VENDOR */}{" "}
            <Section title="Vendor" icon={UserRound}>
              {" "}
              <div className="rounded-xl bg-white p-4">
                {" "}
                <div className="flex items-center gap-3">
                  {" "}
                  <div className="bg-cream flex h-10 w-10 items-center justify-center rounded-full">
                    {" "}
                    <UserRound className="h-4 w-4 text-black/50" />{" "}
                  </div>{" "}
                  <div className="min-w-0">
                    {" "}
                    <p className="text-sm font-semibold text-black">
                      {" "}
                      {venue.vendor?.name || "—"}{" "}
                    </p>{" "}
                    <p className="mt-0.5 truncate text-xs text-black/40">
                      {" "}
                      {venue.vendor?.email || "—"}{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {" "}
                  <InfoItem
                    label="Role"
                    value={venue.vendor?.role || "—"}
                  />{" "}
                  <InfoItem
                    label="Verified"
                    value={
                      venue.vendor?.isVerified ? "Verified" : "Not verified"
                    }
                  />{" "}
                  <InfoItem
                    label="Access"
                    value={venue.vendor?.hasAccess ? "Allowed" : "Blocked"}
                  />{" "}
                  <InfoItem
                    label="Vendor ID"
                    value={venue.vendor?._id || "—"}
                  />{" "}
                </div>{" "}
              </div>{" "}
            </Section>{" "}
            {/* PRICE */}{" "}
            <div className="flex items-center justify-between rounded-2xl bg-white px-5 py-4">
              {" "}
              <div>
                {" "}
                <p className="text-xs font-medium text-black/40">
                  {" "}
                  Price per hour{" "}
                </p>{" "}
                <p className="mt-1 text-xl font-bold text-black">
                  {" "}
                  PKR {Number(venue.pricePerHour).toLocaleString()}{" "}
                </p>{" "}
              </div>{" "}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c8f451]">
                {" "}
                <Tag className="h-4 w-4 text-black" />{" "}
              </div>{" "}
            </div>{" "}
            {/* LOCATION */}{" "}
            <Section title="Location" icon={MapPin}>
              {" "}
              <div className="rounded-xl bg-white p-4">
                {" "}
                <p className="text-sm font-medium text-black">
                  {" "}
                  {venue.location?.address || "No address available"}{" "}
                </p>{" "}
                <p className="mt-1 text-xs text-black/40">
                  {" "}
                  {venue.location?.city || "—"}, {venue.location?.state || "—"},{" "}
                  {venue.location?.country || "—"}{" "}
                </p>{" "}
                {venue.location?.coordinates && (
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-black/35">
                    {" "}
                    <MapPin className="h-3 w-3" />{" "}
                    <span>
                      {" "}
                      {venue.location.coordinates.latitude} ,{" "}
                      {venue.location.coordinates.longitude}{" "}
                    </span>{" "}
                  </div>
                )}{" "}
              </div>{" "}
            </Section>{" "}
            {/* FACILITIES */}{" "}
            <Section title="Facilities" icon={Tag}>
              {" "}
              {facilities.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {" "}
                  {facilities.map((facility) => (
                    <span
                      key={facility}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-black/60"
                    >
                      {" "}
                      {facility}{" "}
                    </span>
                  ))}{" "}
                </div>
              ) : (
                <p className="text-xs text-black/35"> No facilities added. </p>
              )}{" "}
            </Section>{" "}
            {/* OPERATING HOURS */}{" "}
            {operatingHours && (
              <Section title="Operating Hours" icon={Clock3}>
                {" "}
                <div className="overflow-hidden rounded-xl bg-white">
                  {" "}
                  {Object.entries(operatingHours).map(([day, hours]) => (
                    <div
                      key={day}
                      className="flex items-center justify-between border-b border-black/5 px-4 py-3 last:border-0"
                    >
                      {" "}
                      <span className="text-xs font-semibold text-black capitalize">
                        {" "}
                        {day}{" "}
                      </span>{" "}
                      {hours.isOpen ? (
                        <div className="flex items-center gap-2">
                          {" "}
                          <span className="h-1.5 w-1.5 rounded-full bg-[#c8f451]" />{" "}
                          <span className="text-xs font-medium text-black/60">
                            {" "}
                            {hours.openTime} — {hours.closeTime}{" "}
                          </span>{" "}
                        </div>
                      ) : (
                        <span className="text-xs font-medium text-black/30">
                          {" "}
                          Closed{" "}
                        </span>
                      )}{" "}
                    </div>
                  ))}{" "}
                </div>{" "}
              </Section>
            )}{" "}
            {/* BOOKING SETTINGS */}{" "}
            {venue.bookingSettings && (
              <Section title="Booking Settings" icon={CalendarDays}>
                {" "}
                <div className="grid grid-cols-3 gap-3">
                  {" "}
                  <SettingCard
                    label="Slot"
                    value={`${venue.bookingSettings.slotDuration} min`}
                  />{" "}
                  <SettingCard
                    label="Minimum"
                    value={`${venue.bookingSettings.minBookingDuration} min`}
                  />{" "}
                  <SettingCard
                    label="Maximum"
                    value={`${venue.bookingSettings.maxBookingDuration} min`}
                  />{" "}
                </div>{" "}
              </Section>
            )}{" "}
            <Separator className="bg-black/10" /> {/* STATUS */}{" "}
            <Section title="Platform Status" icon={Users}>
              {" "}
              <div className="grid grid-cols-2 gap-3">
                {" "}
                <StatusCard
                  label="Activity"
                  active={venue.isActive}
                  activeLabel="Active"
                  inactiveLabel="Inactive"
                  activeIcon={CheckCircle2}
                  inactiveIcon={XCircle}
                />{" "}
                <StatusCard
                  label="Approval"
                  active={venue.isApproved}
                  activeLabel="Approved"
                  inactiveLabel="Pending"
                  activeIcon={CheckCircle2}
                  inactiveIcon={Clock3}
                />{" "}
              </div>{" "}
            </Section>{" "}
            {/* TIMESTAMPS */}{" "}
            <Section title="Record Information" icon={CalendarDays}>
              {" "}
              <div className="space-y-2">
                {" "}
                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  {" "}
                  <div className="flex items-center gap-2">
                    {" "}
                    <CalendarDays className="h-4 w-4 text-black/35" />{" "}
                    <span className="text-xs text-black/40">
                      {" "}
                      Created{" "}
                    </span>{" "}
                  </div>{" "}
                  <span className="text-xs font-medium text-black/60">
                    {" "}
                    {formattedCreatedAt}{" "}
                  </span>{" "}
                </div>{" "}
                <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
                  {" "}
                  <div className="flex items-center gap-2">
                    {" "}
                    <Clock3 className="h-4 w-4 text-black/35" />{" "}
                    <span className="text-xs text-black/40">
                      {" "}
                      Last updated{" "}
                    </span>{" "}
                  </div>{" "}
                  <span className="text-xs font-medium text-black/60">
                    {" "}
                    {formattedUpdatedAt}{" "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
            </Section>{" "}
          </div>{" "}
        </div>{" "}
      </SheetContent>{" "}
    </Sheet>
  );
}
/* -------------------------------------------------------------------------- */ /* HELPERS */ /* -------------------------------------------------------------------------- */ function Section({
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
      {" "}
      <div className="mb-3 flex items-center gap-2">
        {" "}
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#c8f451]">
          {" "}
          <Icon className="h-3.5 w-3.5 text-black" />{" "}
        </div>{" "}
        <h3 className="text-sm font-semibold text-black"> {title} </h3>{" "}
      </div>{" "}
      {children}{" "}
    </section>
  );
}
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-cream rounded-lg p-3">
      {" "}
      <p className="text-[10px] font-medium text-black/35"> {label} </p>{" "}
      <p className="mt-1 truncate text-xs font-semibold text-black/65">
        {" "}
        {value}{" "}
      </p>{" "}
    </div>
  );
}
function SettingCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-4">
      {" "}
      <p className="text-xs text-black/40">{label}</p>{" "}
      <p className="mt-2 text-sm font-bold text-black"> {value} </p>{" "}
    </div>
  );
}
function StatusCard({
  label,
  active,
  activeLabel,
  inactiveLabel,
  activeIcon: ActiveIcon,
  inactiveIcon: InactiveIcon,
}: {
  label: string;
  active: boolean;
  activeLabel: string;
  inactiveLabel: string;
  activeIcon: React.ElementType;
  inactiveIcon: React.ElementType;
}) {
  const Icon = active ? ActiveIcon : InactiveIcon;
  return (
    <div className="rounded-xl bg-white p-4">
      {" "}
      <p className="text-xs text-black/40">{label}</p>{" "}
      <div className="mt-2 flex items-center gap-2">
        {" "}
        <Icon
          className={`h-4 w-4 ${active ? "text-black" : "text-black/30"}`}
        />{" "}
        <span
          className={`text-sm font-medium ${active ? "text-black" : "text-black/40"}`}
        >
          {" "}
          {active ? activeLabel : inactiveLabel}{" "}
        </span>{" "}
      </div>{" "}
    </div>
  );
}
