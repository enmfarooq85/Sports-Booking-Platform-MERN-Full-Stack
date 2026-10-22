import Venue from "../../models/vendor/venue.js";
import ApiError from "../../utils/api-error.js";
import { deleteFileFromCloudinary } from "../../helpers/cloudinary.js";

export const CreateVenueService = async ({
  vendorId,
  uploadResults,
  ...venueData
}) => {
  const existingVenue = await Venue.findOne({
    vendor: vendorId,
    name: venueData.name,
  });

  if (existingVenue) {
    throw new ApiError({
      message: "You already have a venue with this name.",
      statusCode: 400,
    });
  }

  const venue = await Venue.create({
    vendor: vendorId,
    ...venueData,
    images: uploadResults,
  });

  return venue;
};

export const GetVenuesByIdService = async (userId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const [venues, totalVenues] = await Promise.all([
    Venue.find({ vendor: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Venue.countDocuments({ vendor: userId }),
  ]);

  return {
    venues,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalVenues / limit),
      totalVenues,
      limit,
    },
  };
};

export const UpdateVenueService = async (venueId, userId, data) => {
  const venue = await Venue.findOneAndUpdate(
    {
      _id: venueId,
      vendor: userId,
    },
    data,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!venue) {
    throw new ApiError({
      message: "Venue not found.",
      statusCode: 404,
    });
  }

  return venue;
};

export const DeleteVenueService = async (venueId, userId) => {
  const venue = await Venue.findOne({
    _id: venueId,
    vendor: userId,
  });

  if (!venue) {
    throw new ApiError({
      message: "Venue not found.",
      statusCode: 404,
    });
  }

  if (venue.images?.length) {
    for (const image of venue.images) {
      if (image.publicId) {
        const result = await deleteFileFromCloudinary(image.publicId);
      }
    }
  }

  await Venue.findByIdAndDelete(venueId);

  return venue;
};

export const DeleteVenueImageService = async (
  venueId,
  userId,
  imagePublicId,
) => {
  const venue = await Venue.findOne({
    _id: venueId,
    vendor: userId,
  });

  if (!venue) {
    throw new ApiError({
      message: "Venue not found.",
      statusCode: 404,
    });
  }

  const imageIndex = venue.images.findIndex(
    (image) => image.publicId === imagePublicId,
  );

  if (imageIndex === -1) {
    throw new ApiError({
      message: "Image not found.",
      statusCode: 404,
    });
  }

  await deleteFileFromCloudinary(imagePublicId);

  venue.images.splice(imageIndex, 1);
  await venue.save();
  return venue;
};

export const DeleteAllVenueImagesService = async (venueId, userId) => {
  const venue = await Venue.findOne({
    _id: venueId,
    vendor: userId,
  });

  if (!venue) {
    throw new ApiError({
      message: "Venue not found.",
      statusCode: 404,
    });
  }

  if (!venue.images?.length) {
    throw new ApiError({
      message: "Images not found.",
      statusCode: 404,
    });
  }

  for (const image of venue.images) {
    if (image.publicId) {
      await deleteFileFromCloudinary(image.publicId);
    }
  }

  venue.images = [];
  await venue.save();
  return venue;
};
