import Venue from "../../models/vendor/venue.js";
import ApiError from "../../utils/api-error.js";

export const GetAdminVenuesService = async ({ page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;

  const [venues, totalVenues] = await Promise.all([
    Venue.find()
      .populate({
        path: "vendor",
        select: "name email role hasAccess isVerified",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Venue.countDocuments(),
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

export const UpdateAdminVenueService = async (venueId, data) => {
  const venue = await Venue.findById(venueId);

  if (!venue) {
    throw new ApiError({
      statusCode: 404,
      message: "Venue not found.",
    });
  }

  if (data.isApproved !== undefined) {
    venue.isApproved = data.isApproved;
  }

  if (data.isActive !== undefined) {
    venue.isActive = data.isActive;
  }

  const updatedVenue = await venue.save();

  return updatedVenue;
};
