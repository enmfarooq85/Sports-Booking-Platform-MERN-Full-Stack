import { Router } from "express";

import authRouter from "./auth.js";
import { authLimiter } from "../middlewares/rate-limiting.js";
import vendorVenueRouter from "./vendor/venue.js";
import userBookingRouter from "./user/booking.js";
import vendorBookingRouter from "./vendor/booking.js";
import adminRouter from "./admin/dashboard.js";
import allVenuesRouter from "./all/venues.js";
import adminUserRouter from "./admin/user.js";
import adminVenueRouter from "./admin/venue.js";
import adminBookingRouter from "./admin/booking.js";

const router = Router();

// AUTH:
router.use("/auth", authLimiter, authRouter);

// VENDOR:

// VENUE:
router.use("/vendor", vendorVenueRouter);
// BOOKING:
router.use("/vendor", vendorBookingRouter);

// USER:

// BOOKING:
router.use("/user", userBookingRouter);

// ADMIN:

// BOOKING:
router.use("/admin", adminRouter);

// USER:
router.use("/admin", adminUserRouter);

// VENUE:
router.use("/admin", adminVenueRouter);

// BOOKING:
router.use("/admin", adminBookingRouter)


// ALL:

// VENUES:
router.use("/all", allVenuesRouter);

export default router;
