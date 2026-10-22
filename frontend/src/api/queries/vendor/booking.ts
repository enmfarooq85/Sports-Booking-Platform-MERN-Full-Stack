import { useQuery } from "@tanstack/react-query";
import {
  getVendorBookingMiniStats,
  getVendorMonthlyBookingStats,
  getVendorMonthlyPaymentStats,
} from "@/api/endpoints/vendor/booking";

export const useVendorBookingMiniStats = () => {
  return useQuery({
    queryKey: ["vendor", "mini-stats"],
    queryFn: getVendorBookingMiniStats,
  });
};

export const useVendorMonthlyPaymentStats = () => {
  return useQuery({
    queryKey: ["vendor", "monthly-payments"],
    queryFn: getVendorMonthlyPaymentStats,
  });
};

export const useVendorMonthlyBookingStats = () => {
  return useQuery({
    queryKey: ["vendor", "monthly-bookings"],
    queryFn: getVendorMonthlyBookingStats,
  });
};
