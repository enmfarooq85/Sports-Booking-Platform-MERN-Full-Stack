import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export const getVendorBookingMiniStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.vendor.booking.miniStats
  );
  return response.data;
};

export const getVendorMonthlyPaymentStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.vendor.booking.monthlyRevenueStats
  );

  return response.data;
};

export const getVendorMonthlyBookingStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.vendor.booking.monthlyBookingStats
  );

  return response.data;
};
