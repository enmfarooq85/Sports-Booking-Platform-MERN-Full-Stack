import type { Venue } from "./vendor/venue";

type ApiResponse<T> = {
  success: boolean;
  data: T;
  statusCode: number;
  message: string;
};

export type AddVenueResponse = ApiResponse<Venue>;
export type UpdateVenueResponse = ApiResponse<Venue>;
