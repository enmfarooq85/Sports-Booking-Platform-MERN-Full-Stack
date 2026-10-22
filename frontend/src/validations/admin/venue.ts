import * as Yup from "yup";

export const updateAdminVenueYupSchema = Yup.object({
  isApproved: Yup.boolean().required(),
  isActive: Yup.boolean().required(),
});
