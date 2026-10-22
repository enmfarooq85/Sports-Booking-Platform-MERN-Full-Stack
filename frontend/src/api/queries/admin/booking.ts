import { getAdminBookings } from "@/api/endpoints/admin/booking";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export const useAdminBookings = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["admin", "bookings", page, limit],
    queryFn: () => getAdminBookings(page, limit),
     placeholderData: keepPreviousData,
  });
};
