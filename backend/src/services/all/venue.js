import Venue from "../../models/vendor/venue.js";

export const GetAllVenuesService = async ({
  page = 1,
  limit = 6,
  location,
  category,
  minPrice,
  maxPrice,
  sort = "recommended",
}) => {
  const skip = (page - 1) * limit;

  // --------------------------------
  // Base filter
  // --------------------------------

  const filter = {
    isActive: true,
    isApproved: true,
  };

  // --------------------------------
  // Location filter
  // --------------------------------

  if (location?.trim()) {
    filter["location.city"] = {
      $regex: location.trim(),
      $options: "i",
    };
  }

  // --------------------------------
  // Category filter
  // --------------------------------

  if (category?.trim()) {
    filter.category = category.trim();
  }

  // --------------------------------
  // Price filter
  // --------------------------------

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.pricePerHour = {};

    if (minPrice !== undefined && minPrice !== "") {
      filter.pricePerHour.$gte = Number(minPrice);
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      filter.pricePerHour.$lte = Number(maxPrice);
    }

    if (Object.keys(filter.pricePerHour).length === 0) {
      delete filter.pricePerHour;
    }
  }

  // --------------------------------
  // Sorting
  // --------------------------------

  let sortOption;

  switch (sort) {
    case "price_asc":
      sortOption = { pricePerHour: 1 };
      break;

    case "price_desc":
      sortOption = { pricePerHour: -1 };
      break;

    case "recommended":
    default:
      sortOption = { createdAt: -1 };
      break;
  }

  // --------------------------------
  // Fetch venues
  // --------------------------------

  const [venues, totalVenues] = await Promise.all([
    Venue.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit),

    Venue.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalVenues / limit);

  return {
    venues,

    pagination: {
      currentPage: page,
      totalPages,
      totalVenues,
      limit,
    },
  };
};

export const GetVenueFilterOptionsService = async () => {
  const baseFilter = {
    isActive: true,
    isApproved: true,
  };

  const [categories, locations, priceRange] = await Promise.all([
    // Categories
    Venue.distinct("category", baseFilter),

    // Cities
    Venue.distinct("location.city", baseFilter),

    // Minimum and maximum price
    Venue.aggregate([
      {
        $match: baseFilter,
      },
      {
        $group: {
          _id: null,
          minPrice: { $min: "$pricePerHour" },
          maxPrice: { $max: "$pricePerHour" },
        },
      },
    ]),
  ]);

  return {
    categories: categories.sort(),
    locations: locations.sort((a, b) => a.localeCompare(b)),

    priceRange: {
      min: priceRange[0]?.minPrice ?? 0,
      max: priceRange[0]?.maxPrice ?? 0,
    },
  };
};