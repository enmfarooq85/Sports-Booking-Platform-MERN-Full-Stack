import {
  GetAdminDailyRegistrationStatsService,
  GetAdminDailyVenueBookingStatsService,
} from "../../services/admin/dashboard.js";
import {
  GetAdminMiniStatsService,
  GetAdminMonthlyBookingStatsService,
  GetAdminMonthlyPaymentStatsService,
} from "../../services/admin/dashboard.js";
import ApiResponse from "../../utils/api-response.js";

export const GetAdminMiniStats = async (req, res) => {
  try {
    const stats = await GetAdminMiniStatsService();

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Admin stats fetched successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch stats. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetAdminMonthlyBookingStats = async (req, res) => {
  try {
    const stats = await GetAdminMonthlyBookingStatsService();

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Admin stats fetched successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch stats. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetAdminMonthlyPaymentStats = async (req, res) => {
  try {
    const stats = await GetAdminMonthlyPaymentStatsService();

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Admin stats fetched successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch stats. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetAdminDailyRegistrationStats = async (req, res) => {
  try {
    const stats = await GetAdminDailyRegistrationStatsService();

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Daily registration user vs vendor stats fetched successfully",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch stats. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetAdminDailyVenueBookingStats = async (req, res) => {
  try {
    const stats = await GetAdminDailyVenueBookingStatsService();

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Admin daily venue & booking stats fetched successfully",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to fetch stats. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};
