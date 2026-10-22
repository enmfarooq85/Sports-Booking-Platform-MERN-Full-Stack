import { useQuery } from "@tanstack/react-query";
import { currentUser, verifyEmail } from "@/api/endpoints/auth";

export const useVerifyEmail = (token: string) => {
  return useQuery({
    queryKey: ["user", "verify-email", token],
    queryFn: () => verifyEmail({ token: token! }),
    enabled: !!token,
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["user", "current-user"],
    queryFn: currentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};
