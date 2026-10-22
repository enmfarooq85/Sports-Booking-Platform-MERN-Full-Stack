import { Router } from "express";

import {
  GetAdminMonthlyPaymentStats,
  GetAdminMiniStats,
  GetAdminMonthlyBookingStats,
  GetAdminDailyRegistrationStats,
  GetAdminDailyVenueBookingStats,
} from "../../controllers/admin/dashboard.js";
import { IsUserAuthenticated } from "../../middlewares/auth.js";
import IsValidRole from "../../middlewares/is-valid-role.js";

const adminRouter = Router();

adminRouter.get(
  "/mini-stats",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminMiniStats,
);

adminRouter.get(
  "/monthly-booking-stats",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminMonthlyBookingStats,
);

adminRouter.get(
  "/monthly-payment-stats",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminMonthlyPaymentStats,
);

adminRouter.get(
  "/daily-user-vendor-stats",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminDailyRegistrationStats,
);

adminRouter.get(
  "/daily-venue-booking-stats",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminDailyVenueBookingStats,
);

export default adminRouter;
