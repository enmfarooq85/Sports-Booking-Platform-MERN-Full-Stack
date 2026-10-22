import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export type GetAllVenuesParams = {
  page: number;
  limit: number;
  search?: string;
  location?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
};

export const getAllVenues = async (params: GetAllVenuesParams) => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.all.venue.allVenues,
    {
      params: {
        page: params.page,
        limit: params.limit,
        search: params.search || undefined,
        location: params.location !== "all" ? params.location : undefined,
        category: params.category !== "all" ? params.category : undefined,
        minPrice: params.minPrice,
        maxPrice: params.maxPrice,
      },
    }
  );

  return response.data;
};

export const getVenuesFilters = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.all.venue.venuesFilters
  );

  return response.data;
};

