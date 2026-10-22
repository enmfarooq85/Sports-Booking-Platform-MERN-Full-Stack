import * as Yup from "yup";

export const addVenueYupSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "Venue name must be at least 3 characters")
    .max(100, "Venue name cannot exceed 100 characters")
    .required("Venue name is required"),

  description: Yup.string()
    .trim()
    .min(20, "Description must be at least 10 characters")
    .max(1000, "Description cannot exceed 1000 characters")
    .required("Description is required"),

  category: Yup.string().required("Category is required"),

  pricePerHour: Yup.number()
    .typeError("Price must be a number")
    .min(0, "Price cannot be negative")
    .required("Price per hour is required"),

  address: Yup.string().trim().required("Address is required"),

  city: Yup.string().trim().required("City is required"),

  state: Yup.string().trim().required("State is required"),

  country: Yup.string().trim().required("Country is required"),

  latitude: Yup.number()
    .typeError("Latitude must be a number")
    .min(-90, "Latitude must be between -90 and 90")
    .max(90, "Latitude must be between -90 and 90")
    .required("Latitude is required"),

  longitude: Yup.number()
    .typeError("Longitude must be a number")
    .min(-180, "Longitude must be between -180 and 180")
    .max(180, "Longitude must be between -180 and 180")
    .required("Longitude is required"),

  facilities: Yup.array()
    .of(Yup.string().trim())
    .min(1, "Add at least one facility")
    .required("Facilities are required"),

  images: Yup.array()
    .of(
      Yup.mixed<File>()
        .test(
          "fileType",
          "Only JPG, JPEG, PNG and WEBP images are allowed",
          (file) => {
            if (!file) return true;

            return ["image/webp"].includes(file.type);
          }
        )
        .test("fileSize", "Each image must be less than 5MB", (file) => {
          if (!file) return true;

          return file.size <= 5 * 1024 * 1024;
        })
    )
    .max(5, "You can upload maximum 5 images")
    .required(),
});

export const updateVenueYupSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "Venue name must be at least 3 characters")
    .max(100, "Venue name cannot exceed 100 characters")
    .required("Venue name is required"),

  description: Yup.string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description cannot exceed 1000 characters")
    .required("Description is required"),

  category: Yup.string().required("Category is required"),

  pricePerHour: Yup.number()
    .typeError("Price must be a number")
    .min(0, "Price cannot be negative")
    .required("Price per hour is required"),

  address: Yup.string().trim().required("Address is required"),

  city: Yup.string().trim().required("City is required"),

  state: Yup.string().trim().required("State is required"),

  country: Yup.string().trim().required("Country is required"),

  latitude: Yup.number()
    .typeError("Latitude must be a number")
    .min(-90, "Invalid latitude")
    .max(90, "Invalid latitude")
    .required("Latitude is required"),

  longitude: Yup.number()
    .typeError("Longitude must be a number")
    .min(-180, "Invalid longitude")
    .max(180, "Invalid longitude")
    .required("Longitude is required"),

  facilities: Yup.array()
    .of(Yup.string().trim().required())
    .min(1, "Add at least one facility")
    .required(),

  isActive: Yup.boolean().required(),
});

export const editVenueYupSchema = Yup.object({
  name: Yup.string().required("Venue name is required.").trim(),

  description: Yup.string().required("Description is required.").trim(),

  category: Yup.string().required("Sport category is required."),

  pricePerHour: Yup.number()
    .typeError("Price must be a number.")
    .required("Price is required.")
    .min(0, "Price cannot be negative."),

  address: Yup.string().required("Address is required.").trim(),

  city: Yup.string().required("City is required.").trim(),

  state: Yup.string().optional().trim(),

  country: Yup.string().required("Country is required.").trim(),

  latitude: Yup.number()
    .typeError("Latitude must be a number.")
    .required("Latitude is required."),

  longitude: Yup.number()
    .typeError("Longitude must be a number.")
    .required("Longitude is required."),

  facilities: Yup.array()
    .of(Yup.string().trim())
    .max(20, "You can add a maximum of 20 facilities."),

  existingImages: Yup.array().of(
    Yup.object({
      url: Yup.string().required(),
      publicId: Yup.string().required(),
    })
  ),

  images: Yup.array()
    .of(Yup.mixed<File>().required())
    .test(
      "max-total-images",
      "You can have a maximum of 5 images.",
      function (images) {
        const existingImages = this.parent.existingImages || [];

        const newImages = images || [];

        return existingImages.length + newImages.length <= 5;
      }
    ),

  isActive: Yup.boolean().default(true),
});
