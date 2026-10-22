import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateAdminVenue } from "@/api/endpoints/admin/venue";

export const useUpdateAdminVenue = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminVenue,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "venues"],
      });
    },
  });
};
