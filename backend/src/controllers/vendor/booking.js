import ApiResponse from "../../utils/api-response.js";
import {
  GetBookingStatsService,
  GetMonthlyBookingStatsService,
  GetMonthlyRevenueService,
} from "../../services/vendor/booking.js";

export const GetBookingStats = async (req, res) => {
  try {
    const vendorId = req.user._id;

    const stats = await GetBookingStatsService(vendorId);

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Booking statistics fetched successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message ||
          "Failed to fetch booking statistics. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetMonthlyRevenue = async (req, res) => {
  try {
    const vendorId = req.user._id;

    const revenue = await GetMonthlyRevenueService(vendorId);

    return res.status(200).json({
      success: true,
      message: "Monthly revenue fetched successfully",
      data: revenue,
    });
  } catch (error) {
    console.error("Get Monthly Revenue Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch monthly revenue",
      error: error.message,
    });
  }
};

export const GetMonthlyBookingStats = async (req, res) => {
  try {
    const vendorId = req.user._id;

    const stats = await GetMonthlyBookingStatsService(vendorId);

    return res.status(200).json({
      success: true,
      message: "Monthly booking stats fetched successfully",
      data: stats,
    });
  } catch (error) {
    console.error("Get Monthly Booking Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch monthly booking stats",
      error: error.message,
    });
  }
};
