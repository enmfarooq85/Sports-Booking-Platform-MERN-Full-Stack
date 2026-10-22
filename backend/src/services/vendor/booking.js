import Booking from "../../models/user/booking.js";

export const GetBookingStatsService = async (vendorId) => {
  const now = new Date();

  // Start of today
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  // End of today
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);

  // Start of current month
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  // End of current month
  const endOfMonth = new Date(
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
        vendor: vendorId,
      },
    },

    {
      $group: {
        _id: null,

        // -------------------------
        // Booking counts
        // -------------------------

        totalBookings: {
          $sum: 1,
        },

        confirmedBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "confirmed"] }, 1, 0],
          },
        },

        pendingPaymentBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "pending"] }, 1, 0],
          },
        },

        cancelledBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0],
          },
        },

        rejectedBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "rejected"] }, 1, 0],
          },
        },

        // -------------------------
        // Upcoming
        // -------------------------

        upcomingBookings: {
          $sum: {
            $cond: [
              {
                $and: [
                  {
                    $gte: ["$bookingDate", startOfToday],
                  },
                  {
                    $in: ["$status", ["confirmed", "pending"]],
                  },
                ],
              },
              1,
              0,
            ],
          },
        },

        // -------------------------
        // Today's bookings
        // -------------------------

        todayBookings: {
          $sum: {
            $cond: [
              {
                $and: [
                  {
                    $gte: ["$bookingDate", startOfToday],
                  },
                  {
                    $lte: ["$bookingDate", endOfToday],
                  },
                ],
              },
              1,
              0,
            ],
          },
        },

        // -------------------------
        // Revenue
        // -------------------------

        totalRevenue: {
          $sum: "$totalAmount",
        },

        pendingPaymentAmount: {
          $sum: {
            $cond: [{ $eq: ["$paymentStatus", "pending"] }, "$totalAmount", 0],
          },
        },

        refundedAmount: {
          $sum: {
            $cond: [{ $eq: ["$paymentStatus", "refunded"] }, "$totalAmount", 0],
          },
        },

        // -------------------------
        // Today's revenue
        // -------------------------

        todayRevenue: {
          $sum: {
            $cond: [
              {
                $and: [
                  {
                    $gte: ["$bookingDate", startOfToday],
                  },
                  {
                    $lte: ["$bookingDate", endOfToday],
                  },
                  {
                    $eq: ["$paymentStatus", "paid"],
                  },
                ],
              },
              "$totalAmount",
              0,
            ],
          },
        },
      },
    },

    {
      $project: {
        _id: 0,

        totalBookings: 1,
        upcomingBookings: 1,
        todayBookings: 1,

        confirmedBookings: 1,
        pendingPaymentBookings: 1,
        cancelledBookings: 1,
        rejectedBookings: 1,

        totalRevenue: 1,
        pendingPaymentAmount: 1,
        refundedAmount: 1,

        todayRevenue: 1,
        monthlyRevenue: 1,
      },
    },
  ]);

  // Important: aggregate() returns [] if vendor has no bookings.
  return (
    stats[0] || {
      totalBookings: 0,
      upcomingBookings: 0,
      todayBookings: 0,

      confirmedBookings: 0,
      pendingPaymentBookings: 0,
      cancelledBookings: 0,
      rejectedBookings: 0,

      totalRevenue: 0,
      pendingPaymentAmount: 0,
      refundedAmount: 0,

      todayRevenue: 0,
      monthlyRevenue: 0,
    }
  );
};

export const GetMonthlyRevenueService = async (vendorId) => {
  const now = new Date();

  // Start of current month
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  // Start of 5 months before current month
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const revenue = await Booking.aggregate([
    {
      $match: {
        vendor: vendorId,
        paymentStatus: "paid",

        createdAt: {
          $gte: sixMonthsAgo,
          $lt: new Date(now.getFullYear(), now.getMonth() + 1, 1),
        },
      },
    },

    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },

        revenue: {
          $sum: "$totalAmount",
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

  // Create all 6 months, including months with 0 revenue
  const monthlyRevenue = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    const found = revenue.find(
      (item) => item._id.year === year && item._id.month === month,
    );

    monthlyRevenue.push({
      month: date.toLocaleString("en-US", {
        month: "short",
      }),

      year,

      revenue: found ? found.revenue : 0,
    });
  }

  return monthlyRevenue;
};

export const GetMonthlyBookingStatsService = async (vendorId) => {
  const now = new Date();

  // Start of the month, 5 months before the current month
  const sixMonthsAgo = new Date(
    now.getFullYear(),
    now.getMonth() - 5,
    1
  );

  // Start of next month
  const nextMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    1
  );

  const stats = await Booking.aggregate([
    {
      $match: {
        vendor: vendorId,
        createdAt: {
          $gte: sixMonthsAgo,
          $lt: nextMonth,
        },
      },
    },

    {
      $group: {
        _id: {
          month: { $month: "$createdAt" },
        },

        pending: {
          $sum: {
            $cond: [
              { $eq: ["$status", "pending"] },
              1,
              0,
            ],
          },
        },

        confirmed: {
          $sum: {
            $cond: [
              { $eq: ["$status", "confirmed"] },
              1,
              0,
            ],
          },
        },

        cancelled: {
          $sum: {
            $cond: [
              { $eq: ["$status", "cancelled"] },
              1,
              0,
            ],
          },
        },

        rejected: {
          $sum: {
            $cond: [
              { $eq: ["$status", "rejected"] },
              1,
              0,
            ],
          },
        },
      },
    },

    {
      $sort: {
        "_id.month": 1,
      },
    },
  ]);

  const monthlyStats = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - i,
      1
    );

    const monthNumber = date.getMonth() + 1;

    const found = stats.find(
      (item) => item._id.month === monthNumber
    );

    monthlyStats.push({
      month: date.toLocaleString("en-US", {
        month: "short",
      }),

      pending: found?.pending ?? 0,
      confirmed: found?.confirmed ?? 0,
      cancelled: found?.cancelled ?? 0,
      rejected: found?.rejected ?? 0,
    });
  }

  return monthlyStats;
};