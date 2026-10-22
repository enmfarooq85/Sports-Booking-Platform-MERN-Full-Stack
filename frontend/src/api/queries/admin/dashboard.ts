import { useQuery } from "@tanstack/react-query";

import {
  getAdminDailyDashboardRegisterationStats,
  getAdminDailyDashboardVenueBookingStats,
  getAdminMiniStats,
  getAdminMonthlyBookingStats,
  getAdminMonthlyPaymentStats,
} from "@/api/endpoints/admin/dashboard";

export const useAdminMiniStats = () => {
  return useQuery({
    queryKey: ["admin", "mini-stats"],
    queryFn: getAdminMiniStats,
  });
};

export const useAdminMontlhyBookingStats = () => {
  return useQuery({
    queryKey: ["admin", "monthly-booking-stats"],
    queryFn: getAdminMonthlyBookingStats,
  });
};

export const useAdminMontlhyPaymentStats = () => {
  return useQuery({
    queryKey: ["admin", "monthly-payment-stats"],
    queryFn: getAdminMonthlyPaymentStats,
  });
};

export const useAdminDailyDashboardRegisterationStats = () => {
  return useQuery({
    queryKey: ["admin", "daily-user-registerations"],
    queryFn: getAdminDailyDashboardRegisterationStats,
  });
};

export const useAdminDailyDashboardVenueBookingStats = () => {
  return useQuery({
    queryKey: ["admin", "daily-booking-venue-registerations"],
    queryFn: getAdminDailyDashboardVenueBookingStats,
  });
};
