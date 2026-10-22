import { Router } from "express";

import {
  GetAdminVenues,
  UpdateAdminVenue,
} from "../../controllers/admin/venue.js";
import { IsUserAuthenticated } from "../../middlewares/auth.js";
import IsValidRole from "../../middlewares/is-valid-role.js";

const adminVenueRouter = Router();

adminVenueRouter.get(
  "/venues",
  IsUserAuthenticated,
  IsValidRole("admin"),
  GetAdminVenues,
);

adminVenueRouter.put(
  "/venue/by-id/:venueId",
  IsUserAuthenticated,
  IsValidRole("admin"),
  UpdateAdminVenue,
);

export default adminVenueRouter;
