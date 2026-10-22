import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  forgotPassword,
  signOut,
  resetPassword,
  signin,
  signup,
} from "@/api/endpoints/auth";
import type { AxiosError } from "axios";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPassword,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPassword,
  });
};

export const useSignin = () => {
  return useMutation({
    mutationFn: signin,
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: signup,
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation<void, AxiosError>({
    mutationFn: signOut,

    onSuccess: () => {
      queryClient.clear();
    },
  });
};
