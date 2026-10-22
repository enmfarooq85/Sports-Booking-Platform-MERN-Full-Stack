import ApiResponse from "../../utils/api-response.js";

import { GetAdminBookingsService } from "../../services/admin/booking.js";

export const GetAdminBookings = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const { bookings, pagination } = await GetAdminBookingsService({
      page,
      limit,
    });

    return res.status(200).json(
      new ApiResponse({
        data: bookings,
        pagination,
        message: "Bookings fetched successfully",
        statusCode: 200,
        success: true,
      })
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).json(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch bookings",
        statusCode: error?.statusCode || 500,
        success: false,
      })
    );
  }
};
