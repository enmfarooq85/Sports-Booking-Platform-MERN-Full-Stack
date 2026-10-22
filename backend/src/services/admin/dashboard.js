import User from "../../models/user.js";
import Booking from "../../models/user/booking.js";
import Venue from "../../models/vendor/venue.js";

export const GetAdminMiniStatsService = async () => {
  const [
    // =====================================================
    // USERS
    // =====================================================

    totalRegisteredUsers,
    totalUsers,
    totalVendors,
    totalAdmins,

    // =====================================================
    // VENUES
    // =====================================================

    totalVenues,
    totalActiveVenues,
    totalInactiveVenues,

    // =====================================================
    // BOOKINGS
    // =====================================================

    totalBookings,
    totalPendingBookings,
    totalConfirmedBookings,
    totalCancelledBookings,
    totalRejectedBookings,
    totalCompletedBookings,
    totalExpiredBookings,

    // =====================================================
    // PAYMENTS
    // =====================================================

    totalPaidBookings,
    totalRefundedBookings,

    // =====================================================
    // REVENUE
    // =====================================================

    revenueResult,
    refundedAmountResult,
  ] = await Promise.all([
    // =====================================================
    // USERS
    // =====================================================

    User.countDocuments(),

    User.countDocuments({
      role: "user",
    }),

    User.countDocuments({
      role: "vendor",
    }),

    User.countDocuments({
      role: "admin",
    }),

    // =====================================================
    // VENUES
    // =====================================================

    Venue.countDocuments(),

    Venue.countDocuments({
      isActive: true,
    }),

    Venue.countDocuments({
      isActive: false,
    }),

    // =====================================================
    // BOOKINGS
    // =====================================================

    Booking.countDocuments(),

    Booking.countDocuments({
      status: "pending",
    }),

    Booking.countDocuments({
      status: "confirmed",
    }),

    Booking.countDocuments({
      status: "cancelled",
    }),

    Booking.countDocuments({
      status: "rejected",
    }),

    Booking.countDocuments({
      status: "completed",
    }),

    Booking.countDocuments({
      status: "expired",
    }),

    // =====================================================
    // PAYMENTS
    // =====================================================

    Booking.countDocuments({
      paymentStatus: "paid",
    }),

    Booking.countDocuments({
      paymentStatus: "refunded",
    }),

    // =====================================================
    // TOTAL REVENUE
    // =====================================================

    Booking.aggregate([
      {
        $match: {
          paymentStatus: "paid",
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$totalAmount",
          },
        },
      },
    ]),

    // =====================================================
    // REFUNDED AMOUNT
    // =====================================================

    Booking.aggregate([
      {
        $match: {
          paymentStatus: "refunded",
        },
      },
      {
        $group: {
          _id: null,
          totalRefunded: {
            $sum: "$totalAmount",
          },
        },
      },
    ]),
  ]);

  const totalRevenue = revenueResult[0]?.totalRevenue ?? 0;

  const totalRefunded = refundedAmountResult[0]?.totalRefunded ?? 0;

  return {
    // =====================================================
    // USERS
    // =====================================================

    users: {
      total: totalRegisteredUsers,
      users: totalUsers,
      vendors: totalVendors,
      admins: totalAdmins,
    },

    // =====================================================
    // VENUES
    // =====================================================

    venues: {
      total: totalVenues,
      active: totalActiveVenues,
      inactive: totalInactiveVenues,
    },

    // =====================================================
    // BOOKINGS
    // =====================================================

    bookings: {
      total: totalBookings,
      pending: totalPendingBookings,
      confirmed: totalConfirmedBookings,
      cancelled: totalCancelledBookings,
      rejected: totalRejectedBookings,
      completed: totalCompletedBookings,
      expired: totalExpiredBookings,
    },

    // =====================================================
    // PAYMENTS
    // =====================================================

    payments: {
      paid: totalPaidBookings,
      refunded: totalRefundedBookings,
    },

    // =====================================================
    // REVENUE
    // =====================================================

    revenue: {
      total: totalRevenue,
      refunded: totalRefunded,
      net: totalRevenue - totalRefunded,
    },
  };
};

export const GetAdminMonthlyBookingStatsService = async () => {
  const now = new Date();

  // First day of 11 months before current month
  const twelveMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1);

  // First day of next month
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const stats = await Booking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: twelveMonthsAgo,
          $lt: nextMonth,
        },
      },
    },

    {
      $group: {
        _id: {
          year: {
            $year: "$createdAt",
          },

          month: {
            $month: "$createdAt",
          },
        },

        pending: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "pending"],
              },
              1,
              0,
            ],
          },
        },

        confirmed: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "confirmed"],
              },
              1,
              0,
            ],
          },
        },

        cancelled: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "cancelled"],
              },
              1,
              0,
            ],
          },
        },

        rejected: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "rejected"],
              },
              1,
              0,
            ],
          },
        },

        completed: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "completed"],
              },
              1,
              0,
            ],
          },
        },
      },
    },

    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
  ]);

  const monthlyStats = [];

  // Generate all 12 months
  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    const found = stats.find(
      (item) => item._id.year === year && item._id.month === month,
    );

    monthlyStats.push({
      month: date.toLocaleString("en-US", {
        month: "short",
      }),

      pending: found?.pending ?? 0,
      confirmed: found?.confirmed ?? 0,
      cancelled: found?.cancelled ?? 0,
      rejected: found?.rejected ?? 0,
      completed: found?.completed ?? 0,
    });
  }

  return monthlyStats;
};

export const GetAdminMonthlyPaymentStatsService = async () => {
  const now = new Date();

  // Start of the month 11 months ago
  const startDate = new Date(now.getFullYear(), now.getMonth() - 11, 1);

  // End of current month
  const endDate = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
    23,
    59,
    59,
    999,
  );

  const stats = await Booking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },

    {
      $group: {
        _id: {
          month: {
            $month: "$createdAt",
          },

          year: {
            $year: "$createdAt",
          },
        },

        revenue: {
          $sum: "$totalAmount",
        },
      },
    },

    {
      $project: {
        _id: 0,
        monthNumber: "$_id.month",
        year: "$_id.year",
        revenue: 1,
      },
    },

    {
      $sort: {
        year: 1,
        monthNumber: 1,
      },
    },
  ]);

  // Create lookup map
  const statsMap = new Map(
    stats.map((item) => [`${item.year}-${item.monthNumber}`, item.revenue]),
  );

  // Generate all 12 months
  const monthlyStats = [];

  for (let i = 0; i < 12; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);

    const monthNumber = date.getMonth() + 1;
    const year = date.getFullYear();

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    monthlyStats.push({
      month,
      year,
      revenue: statsMap.get(`${year}-${monthNumber}`) ?? 0,
    });
  }

  return monthlyStats;
};

export const GetAdminDailyRegistrationStatsService = async () => {
  const endDate = new Date();

  // End of today
  endDate.setHours(23, 59, 59, 999);

  const startDate = new Date(endDate);

  // Last 30 days including today
  startDate.setDate(startDate.getDate() - 29);
  startDate.setHours(0, 0, 0, 0);

  const stats = await User.aggregate([
    {
      $match: {
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
        role: {
          $in: ["user", "vendor"],
        },
      },
    },

    {
      $group: {
        _id: {
          date: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          role: "$role",
        },
        count: {
          $sum: 1,
        },
      },
    },

    {
      $group: {
        _id: "$_id.date",

        users: {
          $sum: {
            $cond: [{ $eq: ["$_id.role", "user"] }, "$count", 0],
          },
        },

        vendors: {
          $sum: {
            $cond: [{ $eq: ["$_id.role", "vendor"] }, "$count", 0],
          },
        },
      },
    },

    {
      $project: {
        _id: 0,
        date: "$_id",
        users: 1,
        vendors: 1,
      },
    },

    {
      $sort: {
        date: 1,
      },
    },
  ]);

  // Convert MongoDB result into a quick lookup object
  const statsMap = new Map(
    stats.map((item) => [
      item.date,
      {
        users: item.users,
        vendors: item.vendors,
      },
    ]),
  );

  // Generate every day for the last 30 days
  const dailyStats = [];

  const currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    const date = currentDate.toISOString().split("T")[0];

    const existingStats = statsMap.get(date);

    dailyStats.push({
      date,
      users: existingStats?.users ?? 0,
      vendors: existingStats?.vendors ?? 0,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return dailyStats;
};

export const GetAdminDailyVenueBookingStatsService = async () => {
  const endDate = new Date();

  endDate.setHours(23, 59, 59, 999);

  const startDate = new Date(endDate);

  startDate.setDate(startDate.getDate() - 29);
  startDate.setHours(0, 0, 0, 0);

  const venueStats = await Venue.aggregate([
    {
      $match: {
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },

    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$createdAt",
          },
        },

        venuesCreated: {
          $sum: 1,
        },
      },
    },

    {
      $project: {
        _id: 0,
        date: "$_id",
        venuesCreated: 1,
      },
    },

    {
      $sort: {
        date: 1,
      },
    },
  ]);

  const bookingStats = await Booking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },

    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$createdAt",
          },
        },

        venuesBooked: {
          $sum: 1,
        },
      },
    },

    {
      $project: {
        _id: 0,
        date: "$_id",
        venuesBooked: 1,
      },
    },

    {
      $sort: {
        date: 1,
      },
    },
  ]);

  const venueMap = new Map(
    venueStats.map((item) => [item.date, item.venuesCreated]),
  );

  const bookingMap = new Map(
    bookingStats.map((item) => [item.date, item.venuesBooked]),
  );

  const dailyStats = [];

  for (let i = 0; i < 30; i++) {
    const date = new Date(startDate);

    date.setDate(startDate.getDate() + i);

    const dateString = date.toISOString().split("T")[0];

    dailyStats.push({
      date: dateString,

      venues: venueMap.get(dateString) ?? 0,

      bookings: bookingMap.get(dateString) ?? 0,
    });
  }

  return dailyStats;
};
