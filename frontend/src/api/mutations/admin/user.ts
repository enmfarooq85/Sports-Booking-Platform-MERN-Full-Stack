import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateAdminUser } from "@/api/endpoints/admin/user";

export const useUpdateAdminUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "users"],
      });
    },
  });
};
