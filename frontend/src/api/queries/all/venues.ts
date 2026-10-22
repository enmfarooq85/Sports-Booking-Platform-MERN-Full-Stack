import { useQuery } from "@tanstack/react-query";
import { keepPreviousData } from "@tanstack/react-query";

import {
  getAllVenues,
  getVenuesFilters,
  type GetAllVenuesParams,
} from "@/api/endpoints/all/venues";

export const useAllVenues = (params: GetAllVenuesParams) => {
  return useQuery({
    queryKey: ["venues", params],

    queryFn: () => getAllVenues(params),

    placeholderData: keepPreviousData,
  });
};

export const useAllVenuesFilters = () => {
  return useQuery({
    queryKey: ["all", "filters"],
    queryFn: getVenuesFilters,
  });
};
