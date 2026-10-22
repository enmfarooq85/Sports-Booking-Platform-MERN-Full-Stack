import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createUserBooking,
  updateUserBooking,
} from "@/api/endpoints/user/booking";

export const useUserCreateBooking = () => {
  return useMutation({
    mutationFn: createUserBooking,
  });
};

export const useUserUpdateBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserBooking,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["user", "bookings"],
      });
    },
  });
};
