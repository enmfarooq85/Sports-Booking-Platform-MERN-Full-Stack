import axiosInstance from "@/api/axios/axios-instance";
import type { AddVenueResponse } from "@/types/response";
import { apiEndPoints } from "@/api/endpoints/apis";

export const addVendorVenue = (
  formData: FormData
): Promise<AddVenueResponse> => {
  return axiosInstance.post(
    apiEndPoints.api.v1.vendor.venue.postVenue,
    formData
  );
};

export const getVendorVenues = async (page:number, limit:number) => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.vendor.venue.getVenues,{
       params: { page, limit },
    }
  );

  return response.data;
};

export const updateVendorVenue = async ({
  venueId,
  data,
}: {
  venueId: string;
  data: FormData;
}) => {
  const response = await axiosInstance.put(
    `${apiEndPoints.api.v1.vendor.venue.updateVenue}/${venueId}`,
    data
  );

  return response.data;
};

export const deleteVendorVenue = async (venueId: string) => {
  const response = await axiosInstance.delete(
    `${apiEndPoints.api.v1.vendor.venue.deleteVenue}/${venueId}`
  );

  return response.data;
};
