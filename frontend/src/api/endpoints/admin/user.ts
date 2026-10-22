import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export const getAdminUsers = async (page: number, limit: number) => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.admin.user.allUsers,
    { params: { page, limit } }
  );
  return response.data;
};

export const updateAdminUser = async ({
  userId,
  data,
}: {
  userId: string;
  data: FormData;
}) => {
  const response = await axiosInstance.put(
    `${apiEndPoints.api.v1.admin.user.updateUser}/${userId}`,
    data
  );

  return response.data;
};
