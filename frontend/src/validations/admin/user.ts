import * as Yup from "yup";

export const updateAdminUserYupSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(50, "Name cannot exceed 50 characters.")
    .required("Name is required."),

  email: Yup.string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Email is required."),

  hasAccess: Yup.boolean().required(),

  isVerified: Yup.boolean().required(),
});
