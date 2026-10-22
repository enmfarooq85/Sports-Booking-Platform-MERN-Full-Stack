import { Router } from "express";

import IsValidRole from "../../middlewares/is-valid-role.js";
import { IsUserAuthenticated } from "../../middlewares/auth.js";
import {
  GetBookingStats,
  GetMonthlyBookingStats,
  GetMonthlyRevenue,
} from "../../controllers/vendor/booking.js";

const vendorBookingRouter = Router();

// GET:
vendorBookingRouter.get(
  "/bookings/mini-stats",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  GetBookingStats,
);

vendorBookingRouter.get(
  "/bookings/monthly-bookings-stats",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  GetMonthlyBookingStats,
);

vendorBookingRouter.get(
  "/bookings/monthly-revenue-stats",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  GetMonthlyRevenue,
);

export default vendorBookingRouter;
