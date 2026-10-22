import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export const getAdminBookings = async (page: number, limit: number) => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.booking.allBookings,
    {
      params: { page, limit },
    }
  );
  return response.data;
};
