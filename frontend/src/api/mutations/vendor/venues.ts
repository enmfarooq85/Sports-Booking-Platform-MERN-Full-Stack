import type { AxiosError } from "axios";

import {
  addVendorVenue,
  deleteVendorVenue,
  updateVendorVenue,
} from "@/api/endpoints/vendor/venue";
import type { AddVenueResponse, UpdateVenueResponse } from "@/types/response";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useAddVenue() {
  const queryClient = useQueryClient();

  return useMutation<AddVenueResponse, AxiosError, FormData>({
    mutationFn: addVendorVenue,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "venues"],
      });
    },
  });
}

export function useUpdateVenue() {
  const queryClient = useQueryClient();

  return useMutation<
    UpdateVenueResponse,
    AxiosError,
    {
      venueId: string;
      data: FormData;
    }
  >({
    mutationFn: ({ venueId, data }) =>
      updateVendorVenue({
        venueId,
        data,
      }),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "venues"],
      });

      queryClient.invalidateQueries({
        queryKey: ["venue", variables.venueId],
      });
    },
  });
}

export function useDeleteVenue() {
  const queryClient = useQueryClient();

  return useMutation<void, AxiosError, string>({
    mutationFn: deleteVendorVenue,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendor", "venues"],
      });
    },
  });
}
