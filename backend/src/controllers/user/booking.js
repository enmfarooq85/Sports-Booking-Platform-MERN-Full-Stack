import {
  CreateBookingService,
  DeleteBookingService,
  GetBookingsByUserIdService,
  GetUserMiniBookingStatsService,
  GetUserMonthlyBookingStatsService,
  GetUserMonthlySpendingService,
  UpdateBookingService,
} from "../../services/user/booking.js";
import {
  createBookingJoiSchema,
  updateBookingJoiSchema,
} from "../../validations/user/booking.js";
import ApiResponse from "../../utils/api-response.js";

export const CreateBooking = async (req, res) => {
  try {
    const userId = req.user._id;
    const { venueId } = req.params;

    if (!venueId) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "Venue ID is required.",
          statusCode: 400,
          success: false,
        }),
      );
    }

    const { error, value } = createBookingJoiSchema.validate(req.body);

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

    const { bookingDate, startTime, endTime } = value;

    const booking = await CreateBookingService(
      userId,
      venueId,
      bookingDate,
      startTime,
      endTime,
    );

    return res.status(200).send(
      new ApiResponse({
        data: booking,
        message: "Booking created successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Failed to create booking. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetBookingsByUserId = async (req, res) => {
  try {
    const userId = req.user?._id;

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10),
    );

    const { bookings, pagination } = await GetBookingsByUserIdService({
      userId,
      page,
      limit,
    });

    return res.status(200).send(
      new ApiResponse({
        data: bookings,
        pagination,
        message: "Bookings fetched successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Failed to fetch bookings. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const UpdateBooking = async (req, res) => {
  try {
    const userId = req.user._id;
    const bookingId = req.params.bookingId;

    const { error, value } = updateBookingJoiSchema.validate(req.body);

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

    const updatedBooking = await UpdateBookingService(bookingId, userId, value);

    return res.status(200).send(
      new ApiResponse({
        data: updatedBooking,
        message: "Booking updated successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Failed to update booking. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const DeleteBooking = async (req, res) => {
  try {
    const userId = req.user._id;
    const bookingId = req.params.bookingId;

    const booking = await DeleteBookingService(bookingId, userId);

    return res.status(200).send(
      new ApiResponse({
        data: null,
        message: "Booking deleted successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Failed to delete booking. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetUserMiniBookingStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const stats = await GetUserMiniBookingStatsService(userId);

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Booking stats fetched successfully.",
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

export const GetUserMonthlySpending = async (req, res) => {
  try {
    const userId = req.user._id;

    const stats = await GetUserMonthlySpendingService(userId);

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "User monthly spending fetched successfully.",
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

export const GetUserMonthlyBookingStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const stats = await GetUserMonthlyBookingStatsService(userId);

    return res.status(200).send(
      new ApiResponse({
        data: stats,
        message: "Booking stats fetched successfully.",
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
