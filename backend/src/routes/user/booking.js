import { Router } from "express";

import {
  CreateBooking,
  DeleteBooking,
  GetBookingsByUserId,
  GetUserMiniBookingStats,
  GetUserMonthlyBookingStats,
  GetUserMonthlySpending,
  UpdateBooking,
} from "../../controllers/user/booking.js";
import { IsUserAuthenticated } from "../../middlewares/auth.js";
import IsValidRole from "../../middlewares/is-valid-role.js";

const userBookingRouter = Router();

userBookingRouter.post(
  "/booking/post/:venueId",
  IsUserAuthenticated,
  IsValidRole("user"),
  CreateBooking,
);

userBookingRouter.get(
  "/bookings/by-id",
  IsUserAuthenticated,
  IsValidRole("user"),
  GetBookingsByUserId,
);

userBookingRouter.put(
  "/booking/by-id/:bookingId",
  IsUserAuthenticated,
  IsValidRole("user"),
  UpdateBooking,
);

userBookingRouter.delete(
  "/booking/by-id/:bookingId",
  IsUserAuthenticated,
  IsValidRole("user"),
  DeleteBooking,
);

userBookingRouter.get(
  "/bookings/mini-stats",
  IsUserAuthenticated,
  IsValidRole("user"),
  GetUserMiniBookingStats,
);

userBookingRouter.get(
  "/bookings/monthly-spendings-stats",
  IsUserAuthenticated,
  IsValidRole("user"),
  GetUserMonthlySpending,
);

userBookingRouter.get(
  "/bookings/monthly-bookings-stats",
  IsUserAuthenticated,
  IsValidRole("user"),
  GetUserMonthlyBookingStats,
);

export default userBookingRouter;
