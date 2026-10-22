import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getAdminVenues } from "@/api/endpoints/admin/venue";

export const useAdminVenues = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["admin", "venues", page, limit],

    queryFn: () => getAdminVenues(page, limit),
    placeholderData: keepPreviousData,
  });
};
