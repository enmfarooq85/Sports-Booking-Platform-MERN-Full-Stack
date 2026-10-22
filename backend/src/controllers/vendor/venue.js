import {
  createVenueJoiSchema,
  updateVenueJoiSchema,
} from "../../validations/vendor/venue.js";
import {
  CreateVenueService,
  DeleteAllVenueImagesService,
  DeleteVenueImageService,
  DeleteVenueService,
  GetVenuesByIdService,
  UpdateVenueService,
} from "../../services/vendor/venue.js";
import ApiResponse from "../../utils/api-response.js";
import { uploadFiles } from "../../helpers/cloudinary.js";

export const CreateVenue = async (req, res) => {
  try {
    if (req.body.location) {
      req.body.location = JSON.parse(req.body.location);
    }

    if (req.body.facilities) {
      req.body.facilities = JSON.parse(req.body.facilities);
    }

    if (req.body.operatingHours) {
      req.body.operatingHours = JSON.parse(req.body.operatingHours);
    }

    if (req.body.bookingSettings) {
      req.body.bookingSettings = JSON.parse(req.body.bookingSettings);
    }

    const { error, value } = createVenueJoiSchema.validate(req.body);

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

    const vendorId = req.user._id;

    if (!req.files || req.files.length === 0) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "Please upload at least one venue image.",
          statusCode: 400,
          success: false,
        }),
      );
    }

    const uploadResults = await Promise.all(
      req.files.map(async (file) => {
        const result = await uploadFiles(file.destination, file.filename);

        return {
          url: result.secure_url,
          publicId: result.public_id,
        };
      }),
    );

    const venue = await CreateVenueService({
      vendorId,
      uploadResults,
      ...value,
    });

    return res.status(200).send(
      new ApiResponse({
        data: venue,
        message: "Venue created successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to create venue. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const GetVenuesById = async (req, res) => {
  try {
    const userId = req.user._id;

    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);

    const result = await GetVenuesByIdService(userId, page, limit);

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
        message: error?.message || "Failed to fetch venues. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};
export const UpdateVenue = async (req, res) => {
  try {
    const venueId = req.params.venueId;
    const userId = req.user._id;

    if (req.body.location) {
      req.body.location = JSON.parse(req.body.location);
    }

    if (req.body.facilities) {
      req.body.facilities = JSON.parse(req.body.facilities);
    }

    const { error, value } = updateVenueJoiSchema.validate(req.body);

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

    const updatedVenue = await UpdateVenueService(venueId, userId, value);

    return res.status(200).send(
      new ApiResponse({
        data: updatedVenue,
        message: "Venue updated successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to update venue. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const DeleteVenue = async (req, res) => {
  try {
    const venueId = req.params.venueId;
    const userId = req.user._id;

    const deletedVenue = await DeleteVenueService(venueId, userId);

    return res.status(200).send(
      new ApiResponse({
        data: null,
        message: "Venue deleted successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message: error?.message || "Failed to delete venue. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const DeleteVenueImage = async (req, res) => {
  try {
    const venueId = req.params.venueId;
    const userId = req.user._id;
    const { imagePublicId } = req.body;

    if (!imagePublicId) {
      return res.status(400).send(
        new ApiResponse({
          data: null,
          message: "Image public ID is required.",
          statusCode: 400,
          success: false,
        }),
      );
    }

    const updatedVenue = await DeleteVenueImageService(
      venueId,
      userId,
      imagePublicId,
    );

    return res.status(200).send(
      new ApiResponse({
        data: updatedVenue,
        message: "Venue image deleted successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Failed to delete venue image. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};

export const DeleteAllVenueImages = async (req, res) => {
  try {
    const venueId = req.params.venueId;
    const userId = req.user._id;

    const updatedVenue = await DeleteAllVenueImagesService(venueId, userId);

    return res.status(200).send(
      new ApiResponse({
        data: updatedVenue,
        message: "All venue images deleted successfully.",
        statusCode: 200,
        success: true,
      }),
    );
  } catch (error) {
    return res.status(error?.statusCode || 500).send(
      new ApiResponse({
        data: null,
        message:
          error?.message || "Failed to delete venue images. Please try again.",
        statusCode: error?.statusCode || 500,
        success: false,
      }),
    );
  }
};
