export const apiEndPoints = {
  api: {
    v1: {
      auth: {
        signup: "api/v1/auth/signup",
        signin: "api/v1/auth/signin",
        isAuthenticated: "api/v1/auth/authenticate",
        verifyEmail: "/api/v1/auth/verify-email",
        forgotPassword: "/api/v1/auth/forgot-password",
        resetPassword: "/api/v1/auth/reset-password",
        changePassword: "/api/v1/auth/change-password",
        signout: "api/v1/auth/signout",
      },
      all: {
        venue: {
          allVenues: "api/v1/all/venues",
          venuesFilters:"api/v1/all/venues/filters"
        },
      },
      user: {
        booking: {
          postbooking: "api/v1/user/booking/post",
          getBookings: "api/v1/user/bookings/by-id",
          updateBooking: "api/v1/user/booking/by-id",
          miniStats: "api/v1/user/bookings/mini-stats",
          monthlyBookingStats: "api/v1/user/bookings/monthly-bookings-stats",
          monthlySpendingStats: "api/v1/user/bookings/monthly-spendings-stats",
        },
      },
      vendor: {
        booking: {
          miniStats: "api/v1/vendor/bookings/mini-stats",
          monthlyBookingStats: "api/v1/vendor/bookings/monthly-bookings-stats",
          monthlyRevenueStats: "api/v1/vendor/bookings/monthly-revenue-stats",
        },
        venue: {
          postVenue: "api/v1/vendor/venue/post",
          getVenues: "api/v1/vendor/venues/by-id",
          updateVenue: "api/v1/vendor/venue/by-id",
          deleteVenue: "api/v1/vendor/venue/by-id",
        },
      },

      admin: {
        booking: {
          allBookings: "api/v1/admin/bookings",
        },
        dashboard: {
          miniStats: "api/v1/admin/mini-stats",
          monthlyBookingStats: "api/v1/admin/monthly-booking-stats",
          monthlyPaymentStats: "api/v1/admin/monthly-payment-stats",
          dailyUserVendorStats: "api/v1/admin/daily-user-vendor-stats",
          dailyVenueBookingStats: "api/v1/admin/daily-venue-booking-stats",
        },
        user: {
          allUsers: "api/v1/admin/users",
          updateUser: "api/v1/admin/user/by-id",
        },
        venue: {
          allVenues: "api/v1/admin/venues",
          updateVenue: "api/v1/admin/venue/by-id",
        },
      },
    },
  },
};
