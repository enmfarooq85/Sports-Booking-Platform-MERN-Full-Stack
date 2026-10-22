import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export const getAdminVenues = async (page: number, limit: number) => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.venue.allVenues,
    {
      params: {
        page,
        limit,
      },
    }
  );
  return response.data;
};

export const updateAdminVenue = async ({
  venueId,
  data,
}: {
  venueId: string;
  data: {
    isApproved?: boolean;
    isActive?: boolean;
  };
}) => {
  const response = await axiosInstance.put(
    `${apiEndPoints.api.v1.admin.venue.updateVenue}/${venueId}`,
    data
  );

  return response.data;
};
