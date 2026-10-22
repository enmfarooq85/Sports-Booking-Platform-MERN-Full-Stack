import ApiResponse from "../../utils/api-response.js";

import {
  GetAdminVenuesService,
  UpdateAdminVenueService,
} from "../../services/admin/venue.js";
import { updateAdminVenueJoiSchema } from "../../validations/admin/venue.js";

export const GetAdminVenues = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10),
    );

    const { venues, pagination } = await GetAdminVenuesService({
      page,
      limit,
    });

    return res.status(200).json(
      new ApiResponse({
        data: venues,
        pagination,
        message: "All venues fetched successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).json(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch venues",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const UpdateAdminVenue = async (req, res) => {
  try {
    const { venueId } = req.params;

    const { error, value } = updateAdminVenueJoiSchema.validate(req.body);

    if (error) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: error.details[0].message,
          statusCode: 400,
          success: false,
        }),
      );
    }
    const venue = await UpdateAdminVenueService(venueId, value);

    return res.status(200).json(
      new ApiResponse({
        data: venue,
        message: "Venue status updated successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).json(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch venues",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};
