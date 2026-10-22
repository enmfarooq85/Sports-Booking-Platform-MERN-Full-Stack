import { getVendorVenues } from "@/api/endpoints/vendor/venue";
import { useQuery } from "@tanstack/react-query";
import { keepPreviousData } from "@tanstack/react-query";

export const useVendorVenues = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["vendor", "venues",  page, limit],
    queryFn: () => getVendorVenues(page, limit),
    placeholderData: keepPreviousData,
  });
};
