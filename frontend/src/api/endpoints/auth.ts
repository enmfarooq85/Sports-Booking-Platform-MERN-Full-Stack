import axiosInstance from "@/api/axios/axios-instance";
import { apiEndPoints } from "@/api/endpoints/apis";

export const signup = async (userData: {
  name: string;
  email: string;
  role: string;
  password: string;
}) => {
  const response = await axiosInstance.post(
    apiEndPoints.api.v1.auth.signup,
    userData
  );
  return response.data;
};

export const signin = async (userData: { email: string; password: string }) => {
  const response = await axiosInstance.post(
    apiEndPoints.api.v1.auth.signin,
    userData
  );
  return response.data;
};

export const currentUser = async () => {
  const response = await axiosInstance.get(
    apiEndPoints.api.v1.auth.isAuthenticated,
    {
      withCredentials: true,
    }
  );

  return response.data;
};

export const forgotPassword = async (data: { email: string }) => {
  const response = await axiosInstance.post(
    apiEndPoints.api.v1.auth.forgotPassword,
    data
  );
  return response.data;
};

export const verifyEmail = async (data: { token: string }) => {
  const response = await axiosInstance.get(
    `${apiEndPoints.api.v1.auth.verifyEmail}/${data.token}`
  );
  return response.data;
};

export const resetPassword = async (data: {
  token: string;
  newPassword: string;
}) => {
  const response = await axiosInstance.put(
    `${apiEndPoints.api.v1.auth.resetPassword}/${data.token}`,
    data
  );
  return response.data;
};

export const signOut = async () => {
  const response = await axiosInstance.post(
    apiEndPoints.api.v1.auth.signout,
    {},
    {
      withCredentials: true,
    }
  );

  return response.data;
};
