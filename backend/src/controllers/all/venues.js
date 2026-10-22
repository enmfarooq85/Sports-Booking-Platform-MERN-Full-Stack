import ApiResponse from "../../utils/api-response.js";
import {
  GetAllVenuesService,
  GetVenueFilterOptionsService,
} from "../../services/all/venue.js";

export const GetAllVenues = async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);

    const limit = Math.min(
      Math.max(Number(req.query.limit) || 6, 1),
      50,
    );

    const {
      location,
      category,
      minPrice,
      maxPrice,
      sort = "recommended",
    } = req.query;

    const result = await GetAllVenuesService({
      page,
      limit,
      location,
      category,
      minPrice,
      maxPrice,
      sort,
    });

    return res.status(200).send(
      new ApiResponse({
        data: result.venues,
        message: "Venues fetched successfully.",
        statusCode: 200,
        success: true,
        pagination: result.pagination,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch venues.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetVenueFilterOptions = async (req, res) => {
  try {
    const result = await GetVenueFilterOptionsService();

    return res.status(200).send(
      new ApiResponse({
        data: result,
        message: "Venue filter options fetched successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Failed to fetch venue filter options.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};