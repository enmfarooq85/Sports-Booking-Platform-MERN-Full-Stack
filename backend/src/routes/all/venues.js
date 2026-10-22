import { Router } from "express";

import { GetAllVenues, GetVenueFilterOptions } from "../../controllers/all/venues.js";

const allVenuesRouter = Router();

allVenuesRouter.get("/venues", GetAllVenues);

allVenuesRouter.get("/venues/filters", GetVenueFilterOptions);

export default allVenuesRouter;
