import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getAdminUsers } from "@/api/endpoints/admin/user";
import { number } from "yup";

export const useAdminUsers = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["admin", "users", page, number],
    queryFn: () => getAdminUsers(page, limit),
    placeholderData: keepPreviousData,
  });
};
