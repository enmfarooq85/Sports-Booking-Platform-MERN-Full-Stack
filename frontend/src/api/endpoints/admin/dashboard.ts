import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export const getAdminMiniStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.dashboard.miniStats
  );
  return response.data;
};

export const getAdminMonthlyBookingStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.dashboard.monthlyBookingStats
  );

  return response.data;
};

export const getAdminMonthlyPaymentStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.dashboard.monthlyPaymentStats
  );

  return response.data;
};

export const getAdminDailyDashboardRegisterationStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.dashboard.dailyUserVendorStats
  );

  return response.data;
};

export const getAdminDailyDashboardVenueBookingStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.dashboard.dailyVenueBookingStats
  );

  return response.data;
};
