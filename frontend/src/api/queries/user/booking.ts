import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
  getUserBookingMiniStats,
  getUserBookings,
  getUserMonthlyBookingStats,
  getUserMonthlySpendingsStats,
} from "@/api/endpoints/user/booking";

export const useUserBookings = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["user", "bookings", page, limit],
    queryFn: () => getUserBookings(page, limit),
    placeholderData: keepPreviousData,
  });
};

export const useUserBookingMiniStats = () => {
  return useQuery({
    queryKey: ["user", "mini-stats"],
    queryFn: getUserBookingMiniStats,
  });
};

export const useUserMonthlySpendingsStats = () => {
  return useQuery({
    queryKey: ["user", "monthly-spendings"],
    queryFn: getUserMonthlySpendingsStats,
  });
};

export const useUserMonthlyBookingStats = () => {
  return useQuery({
    queryKey: ["user", "monthly-bookings"],
    queryFn: getUserMonthlyBookingStats,
  });
};
