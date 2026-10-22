import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export const createUserBooking = async (data: {
  venueId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
}) => {
  const response = await axiosInstance.post(
    `${apiEndPoints.api.v1.user.booking.postbooking}/${data?.venueId}`,
    {
      bookingDate: data.bookingDate,
      startTime: data.startTime,
      endTime: data.endTime,
    }
  );

  return response.data;
};

export const getUserBookings = async (page: number, limit: number) => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.user.booking.getBookings,
    {
      params: { page, limit },
    }
  );

  return response.data;
};

export const getUserBookingMiniStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.user.booking.miniStats
  );
  return response.data;
};

export const getUserMonthlySpendingsStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.user.booking.monthlySpendingStats
  );

  return response.data;
};

export const getUserMonthlyBookingStats = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.user.booking.monthlyBookingStats
  );

  return response.data;
};

export const updateUserBooking = async ({
  bookingId,
  data,
}: {
  bookingId: string;
  data: {
    status: "pending" | "cancelled";
  };
}) => {
  const response = await axiosInstance.put(
    `${apiEndPoints.api.v1.user.booking.updateBooking}/${bookingId}`,
    data
  );

  return response.data;
};
