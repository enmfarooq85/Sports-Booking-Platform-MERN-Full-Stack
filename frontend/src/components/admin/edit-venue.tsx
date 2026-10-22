import { useFormik } from "formik";
import { toast } from "sonner";
import { Building2, Check, CircleOff, Loader2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { handleAxiosError } from "@/api/axios/axios-error";
import { useUpdateAdminVenue } from "@/api/mutations/admin/venue";
import { updateAdminVenueYupSchema } from "@/validations/admin/venue";

import type { AdminVenue } from "@/types/admin/venue";

type AdminVenueStatusFormValues = { isApproved: boolean; isActive: boolean };

export default function AdminEditVenueDrawer({
  venue,
  open,
  setOpen,
}: {
  venue: AdminVenue | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const updateVenueStatusMutation = useUpdateAdminVenue();
  const { values, errors, touched, handleSubmit, setFieldValue, resetForm } =
    useFormik<AdminVenueStatusFormValues>({
      enableReinitialize: true,
      initialValues: {
        isApproved: venue?.isApproved ?? false,
        isActive: venue?.isActive ?? false,
      },
      validationSchema: updateAdminVenueYupSchema,
      onSubmit: (values) => {
        if (!venue) return;
        updateVenueStatusMutation.mutate(
          {
            venueId: venue._id,
            data: { isApproved: values.isApproved, isActive: values.isActive },
          },
          {
            onSuccess: (data) => {
              toast.success(
                data?.message || "Venue status updated successfully."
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
  if (!venue) return null;
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {" "}
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-xl"
      >
        {" "}
        {/* HEADER */}{" "}
        <SheetHeader className="shrink-0 border-b border-black/10 px-6 py-5 sm:px-7">
          {" "}
          <div className="flex items-center gap-3">
            {" "}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
              {" "}
              <Building2 className="h-4 w-4" />{" "}
            </div>{" "}
            <div>
              {" "}
              <SheetTitle className="text-lg font-bold tracking-tight text-black">
                {" "}
                Edit Venue Status{" "}
              </SheetTitle>{" "}
              <SheetDescription className="mt-1 text-xs text-black/40">
                {" "}
                Manage approval and availability for this venue.{" "}
              </SheetDescription>{" "}
            </div>{" "}
          </div>{" "}
        </SheetHeader>{" "}
        {/* FORM */}{" "}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          {" "}
          {/* CONTENT */}{" "}
          <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">
            {" "}
            <div className="space-y-6">
              {" "}
              {/* VENUE INFO */}{" "}
              <div className="rounded-2xl bg-white p-5">
                {" "}
                <div className="flex items-start gap-4">
                  {" "}
                  <div className="bg-cream flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl">
                    {" "}
                    {venue.images?.length > 0 ? (
                      <img
                        src={venue.images[0]?.url}
                        alt={venue.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Building2 className="h-5 w-5 text-black/25" />
                    )}{" "}
                  </div>{" "}
                  <div className="min-w-0">
                    {" "}
                    <h3 className="truncate text-sm font-bold text-black">
                      {" "}
                      {venue.name}{" "}
                    </h3>{" "}
                    <p className="mt-1 text-xs text-black/40">
                      {" "}
                      {venue.category}{" "}
                    </p>{" "}
                    <p className="mt-1 truncate text-[11px] text-black/25">
                      {" "}
                      ID: {venue._id}{" "}
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              {/* APPROVAL */}{" "}
              <section>
                {" "}
                <div className="mb-3">
                  {" "}
                  <h3 className="text-sm font-bold text-black">
                    {" "}
                    Venue approval{" "}
                  </h3>{" "}
                  <p className="mt-1 text-xs leading-5 text-black/40">
                    {" "}
                    Control whether this venue is approved to operate on the
                    platform.{" "}
                  </p>{" "}
                </div>{" "}
                <div className="rounded-2xl border border-black/10 bg-white p-4">
                  {" "}
                  <div className="flex items-center justify-between gap-4">
                    {" "}
                    <div className="flex items-start gap-3">
                      {" "}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${values.isApproved ? "bg-[#c8f451]" : "bg-black/5"}`}
                      >
                        {" "}
                        {values.isApproved ? (
                          <Check className="h-4 w-4 text-black" />
                        ) : (
                          <CircleOff className="h-4 w-4 text-black/30" />
                        )}{" "}
                      </div>{" "}
                      <div>
                        {" "}
                        <p className="text-sm font-semibold text-black">
                          {" "}
                          Approved{" "}
                        </p>{" "}
                        <p className="mt-1 max-w-sm text-xs leading-5 text-black/40">
                          {" "}
                          Approved venues can be made available to
                          customers.{" "}
                        </p>{" "}
                        {touched.isApproved && errors.isApproved && (
                          <p className="mt-1 text-xs text-red-500">
                            {" "}
                            {errors.isApproved}{" "}
                          </p>
                        )}{" "}
                      </div>{" "}
                    </div>{" "}
                    <Checkbox
                      checked={values.isApproved}
                      onCheckedChange={(checked) =>
                        setFieldValue("isApproved", Boolean(checked))
                      }
                      className="data-[state=checked]:border-black data-[state=checked]:bg-black data-[state=checked]:text-white"
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              {/* ACTIVE */}{" "}
              <section>
                {" "}
                <div className="mb-3">
                  {" "}
                  <h3 className="text-sm font-bold text-black">
                    {" "}
                    Venue availability{" "}
                  </h3>{" "}
                  <p className="mt-1 text-xs leading-5 text-black/40">
                    {" "}
                    Control whether this venue is currently active and available
                    on the platform.{" "}
                  </p>{" "}
                </div>{" "}
                <div className="rounded-2xl border border-black/10 bg-white p-4">
                  {" "}
                  <div className="flex items-center justify-between gap-4">
                    {" "}
                    <div className="flex items-start gap-3">
                      {" "}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${values.isActive ? "bg-[#c8f451]" : "bg-black/5"}`}
                      >
                        {" "}
                        {values.isActive ? (
                          <Check className="h-4 w-4 text-black" />
                        ) : (
                          <CircleOff className="h-4 w-4 text-black/30" />
                        )}{" "}
                      </div>{" "}
                      <div>
                        {" "}
                        <p className="text-sm font-semibold text-black">
                          {" "}
                          Venue active{" "}
                        </p>{" "}
                        <p className="mt-1 max-w-sm text-xs leading-5 text-black/40">
                          {" "}
                          Active venues can be discovered and booked by
                          customers.{" "}
                        </p>{" "}
                        {touched.isActive && errors.isActive && (
                          <p className="mt-1 text-xs text-red-500">
                            {" "}
                            {errors.isActive}{" "}
                          </p>
                        )}{" "}
                      </div>{" "}
                    </div>{" "}
                    <Checkbox
                      checked={values.isActive}
                      onCheckedChange={(checked) =>
                        setFieldValue("isActive", Boolean(checked))
                      }
                      className="data-[state=checked]:border-black data-[state=checked]:bg-black data-[state=checked]:text-white"
                    />{" "}
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              {/* WARNING */}{" "}
              {values.isApproved === false && values.isActive === true && (
                <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-4">
                  {" "}
                  <p className="text-xs font-semibold text-black">
                    {" "}
                    Venue is not approved{" "}
                  </p>{" "}
                  <p className="mt-1 text-xs leading-5 text-black/40">
                    {" "}
                    This venue is active but has not been approved. Your backend
                    should prevent unapproved venues from being publicly
                    bookable.{" "}
                  </p>{" "}
                </div>
              )}{" "}
              {/* CURRENT STATUS */}{" "}
              <div className="rounded-2xl border border-black/10 bg-white p-5">
                {" "}
                <p className="text-xs font-semibold tracking-[0.15em] text-black/35 uppercase">
                  {" "}
                  Current status{" "}
                </p>{" "}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {" "}
                  <StatusCard
                    label="Approval"
                    value={values.isApproved ? "Approved" : "Pending"}
                    active={values.isApproved}
                  />{" "}
                  <StatusCard
                    label="Activity"
                    value={values.isActive ? "Active" : "Inactive"}
                    active={values.isActive}
                  />{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* FOOTER */}{" "}
          <div className="bg-cream shrink-0 border-t border-black/10 px-6 py-4 sm:px-7">
            {" "}
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              {" "}
              <Button
                type="button"
                variant="outline"
                disabled={updateVenueStatusMutation.isPending}
                onClick={() => {
                  resetForm();
                  setOpen(false);
                }}
                className="h-11 rounded-xl border-black/10 bg-transparent px-5 font-semibold text-black shadow-none hover:bg-black/5"
              >
                {" "}
                Cancel{" "}
              </Button>{" "}
              <Button
                type="submit"
                disabled={updateVenueStatusMutation.isPending}
                className="h-11 rounded-xl bg-black px-6 font-semibold text-white shadow-none hover:bg-black/85"
              >
                {" "}
                {updateVenueStatusMutation.isPending ? (
                  <>
                    {" "}
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                    Updating...{" "}
                  </>
                ) : (
                  <>
                    {" "}
                    <Check className="mr-2 h-4 w-4" /> Update Venue{" "}
                  </>
                )}{" "}
              </Button>{" "}
            </div>{" "}
          </div>{" "}
        </form>{" "}
      </SheetContent>{" "}
    </Sheet>
  );
}
function StatusCard({
  label,
  value,
  active,
}: {
  label: string;
  value: string;
  active: boolean;
}) {
  return (
    <div className="rounded-xl bg-[#f3f1e9] p-4">
      {" "}
      <p className="text-xs text-black/40">{label}</p>{" "}
      <div className="mt-2 flex items-center gap-2">
        {" "}
        <span
          className={`h-2 w-2 rounded-full ${active ? "bg-[#c8f451]" : "bg-black/20"}`}
        />{" "}
        <span
          className={`text-sm font-semibold ${active ? "text-black" : "text-black/40"}`}
        >
          {" "}
          {value}{" "}
        </span>{" "}
      </div>{" "}
    </div>
  );
}
