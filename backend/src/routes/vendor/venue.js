import { Router } from "express";

import IsValidRole from "../../middlewares/is-valid-role.js";
import {
  CreateVenue,
  DeleteAllVenueImages,
  DeleteVenue,
  DeleteVenueImage,
  GetVenuesById,
  UpdateVenue,
} from "../../controllers/vendor/venue.js";
import Multer from "../../middlewares/multer.js";
import FilesCleanup from "../../middlewares/file-cleanup.js";
import { IsUserAuthenticated } from "../../middlewares/auth.js";

const vendorVenueRouter = Router();

// POST:
vendorVenueRouter.post(
  "/venue/post",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  Multer.array("images", 5),
  FilesCleanup,
  CreateVenue,
);

vendorVenueRouter.get(
  "/venues/by-id",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  GetVenuesById,
);

vendorVenueRouter.put(
  "/venue/by-id/:venueId",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  Multer.array("images", 5),
  FilesCleanup,
  UpdateVenue,
);

vendorVenueRouter.delete(
  "/venue/by-id/:venueId",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  DeleteVenue,
);

vendorVenueRouter.delete(
  "/venue/image/delete/:venueId",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  DeleteVenueImage,
);

vendorVenueRouter.delete(
  "/venue/images/delete/:venueId",
  IsUserAuthenticated,
  IsValidRole("vendor"),
  DeleteAllVenueImages,
);

export default vendorVenueRouter;
