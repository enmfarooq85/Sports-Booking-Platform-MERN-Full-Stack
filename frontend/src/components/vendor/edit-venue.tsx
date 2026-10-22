import { useState } from "react";
import { toast } from "sonner";
import { useFormik } from "formik";
import { Building2, Check, Loader2, Plus, X } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

import Input from "@/components/input";
import Textarea from "@/components/textarea";

import type { Venue, EditVenueFormValues } from "@/types/vendor/venue";

import Select from "@/components/select";
import { editVenueYupSchema } from "@/validations/vendor/venue";
import { useUpdateVenue } from "@/api/mutations/vendor/venues";

import { handleAxiosError } from "@/api/axios/axios-error";

const categories = [
  "Cricket",
  "Football",
  "Tennis",
  "Badminton",
  "Basketball",
  "Padel",
];

export default function EditVenueDrawer({
  venue,
  open,
  setOpen,
}: {
  venue: Venue | null;
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const updateVenueMutation = useUpdateVenue();

  const [facilityInput, setFacilityInput] = useState("");

  const {
    values,
    errors,
    touched,
    handleSubmit,
    handleChange,
    handleBlur,
    setFieldValue,
    resetForm,
  } = useFormik<EditVenueFormValues>({
    enableReinitialize: true,

    initialValues: {
      name: venue?.name || "",
      description: venue?.description || "",
      category: venue?.category || "",
      pricePerHour: venue?.pricePerHour || 0,

      address: venue?.location?.address || "",
      city: venue?.location?.city || "",
      state: venue?.location?.state || "",
      country: venue?.location?.country || "Pakistan",

      latitude: venue?.location?.coordinates?.latitude || 0,

      longitude: venue?.location?.coordinates?.longitude || 0,

      facilities: venue?.facilities || [],

      isActive: venue?.isActive ?? true,
    },

    validationSchema: editVenueYupSchema,

    onSubmit: (values) => {
      if (!venue) return;

      const formData = new FormData();

      formData.append("name", values.name);
      formData.append("description", values.description);
      formData.append("category", values.category);
      formData.append("pricePerHour", String(values.pricePerHour));

      formData.append(
        "location",
        JSON.stringify({
          address: values.address,
          city: values.city,
          state: values.state,
          country: values.country,
          coordinates: {
            latitude: values.latitude,
            longitude: values.longitude,
          },
        })
      );

      formData.append("facilities", JSON.stringify(values.facilities));

      formData.append("isActive", String(values.isActive));

      updateVenueMutation.mutate(
        {
          venueId: venue._id,
          data: formData,
        },
        {
          onSuccess: (data) => {
            toast.success(data.message || "Venue updated successfully.");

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

  const addFacility = () => {
    const facility = facilityInput.trim();

    if (!facility) return;

    if (values.facilities.includes(facility)) {
      setFacilityInput("");
      return;
    }

    setFieldValue("facilities", [...values.facilities, facility]);

    setFacilityInput("");
  };

  const removeFacility = (facility: string) => {
    setFieldValue(
      "facilities",
      values.facilities.filter((item) => item !== facility)
    );
  };

  if (!venue) return null;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="bg-cream w-full border-l border-black/10 p-0 text-black sm:max-w-2xl"
      >
        <SheetHeader className="shrink-0 border-b border-black/10 px-6 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="text-cream flex h-9 w-9 items-center justify-center rounded-xl bg-black">
              <Building2 className="h-4 w-4" />
            </div>

            <div>
              <SheetTitle className="text-lg font-bold tracking-tight text-black">
                Edit Venue
              </SheetTitle>

              <SheetDescription className="mt-1 text-xs text-black/40">
                Update your venue information and settings.
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">
            <div className="space-y-7">
              <div className="space-y-5">
                <Input
                  id="name"
                  name="name"
                  label="Venue name"
                  placeholder="Elite Sports Arena"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.name}
                  touched={touched.name}
                />

                <Textarea
                  id="description"
                  name="description"
                  label="Description"
                  placeholder="Describe your venue..."
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={errors.description}
                  touched={touched.description}
                />

                <div className="space-y-5">
                  <Select
                    id="category"
                    label="Sport"
                    placeholder="Select sport"
                    value={values.category}
                    options={categories}
                    onChange={(value) => setFieldValue("category", value)}
                    touched={touched.category}
                    error={errors.category}
                  />
                </div>

                <div className="space-y-5">
                  <Input
                    id="pricePerHour"
                    name="pricePerHour"
                    label="Price / hour"
                    type="number"
                    min={0}
                    placeholder="2500"
                    value={values.pricePerHour}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.pricePerHour}
                    touched={touched.pricePerHour}
                  />
                </div>
                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-black">Location</h3>

                    <p className="mt-1 text-xs text-black/40">
                      Update where customers can find your venue.
                    </p>
                  </div>

                  <Input
                    id="address"
                    name="address"
                    label="Address"
                    placeholder="Main Boulevard"
                    value={values.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.address}
                    touched={touched.address}
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                      id="city"
                      name="city"
                      label="City"
                      placeholder="Lahore"
                      value={values.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.city}
                      touched={touched.city}
                    />

                    <Input
                      id="state"
                      name="state"
                      label="State / Province"
                      placeholder="Punjab"
                      value={values.state}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.state}
                      touched={touched.state}
                    />
                  </div>

                  <Input
                    id="country"
                    name="country"
                    label="Country"
                    placeholder="Pakistan"
                    value={values.country}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.country}
                    touched={touched.country}
                  />

                  <div className="rounded-xl border border-black/10 bg-white p-4">
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-black">
                        Map coordinates
                      </p>

                      <p className="mt-1 text-xs text-black/40">
                        Used to accurately place your venue on the map.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Input
                        id="latitude"
                        name="latitude"
                        label="Latitude"
                        type="number"
                        placeholder="31.5204"
                        value={values.latitude}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.latitude}
                        touched={touched.latitude}
                      />

                      <Input
                        id="longitude"
                        name="longitude"
                        label="Longitude"
                        type="number"
                        placeholder="74.3587"
                        value={values.longitude}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.longitude}
                        touched={touched.longitude}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-black">Facilities</h3>

                    <p className="mt-1 text-xs text-black/40">
                      Update the facilities available at your venue.
                    </p>
                  </div>

                  <div className="rounded-xl border border-black/10 bg-white p-4">
                    <div className="flex gap-2">
                      <input
                        value={facilityInput}
                        onChange={(event) =>
                          setFacilityInput(event.target.value)
                        }
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            addFacility();
                          }
                        }}
                        placeholder="Parking, Floodlights..."
                        className="h-11 min-w-0 flex-1 rounded-xl border border-black/10 bg-white px-3 text-sm text-black outline-none placeholder:text-black/30 focus:border-black/40"
                      />

                      <Button
                        type="button"
                        onClick={addFacility}
                        className="text-cream h-11 shrink-0 rounded-xl bg-black px-4 shadow-none hover:bg-black/85"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    {values.facilities.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {values.facilities.map((facility) => (
                          <div
                            key={facility}
                            className="bg-cream flex items-center gap-2 rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-black"
                          >
                            {facility}

                            <button
                              type="button"
                              onClick={() => removeFacility(facility)}
                              className="text-black/35 transition-colors hover:text-black"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white p-4">
                  <div>
                    <p className="text-sm font-semibold text-black">
                      Venue active
                    </p>

                    <p className="mt-1 text-xs text-black/40">
                      Allow customers to discover and book this venue.
                    </p>
                  </div>

                  <Checkbox
                    checked={values.isActive}
                    onCheckedChange={(checked) =>
                      setFieldValue("isActive", Boolean(checked))
                    }
                    className="data-[state=checked]:text-cream border-black/20 data-[state=checked]:border-black data-[state=checked]:bg-black"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-cream shrink-0 border-t border-black/10 px-6 py-4 sm:px-7">
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={updateVenueMutation.isPending}
                onClick={() => setOpen(false)}
                className="h-11 rounded-xl border-black/10 bg-transparent px-5 font-semibold text-black shadow-none hover:bg-black/5"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={updateVenueMutation.isPending}
                className="text-cream h-11 rounded-xl bg-black px-6 font-semibold shadow-none hover:bg-black/85"
              >
                {updateVenueMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Update...
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Update Venue
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
