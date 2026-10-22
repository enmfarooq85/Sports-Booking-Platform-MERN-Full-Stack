import { Router } from "express";

import { GetAdminBookings } from "../../controllers/admin/booking.js";
import { IsUserAuthenticated } from "../../middlewares/auth.js";
import IsValidRole from "../../middlewares/is-valid-role.js";

const adminBookingRouter = Router();

adminBookingRouter.get(
  "/bookings",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminBookings,
);

export default adminBookingRouter;
