// Libraries Imports
import { AxiosError } from "axios";
import { toast } from "sonner";

export function handleAxiosError(
  error: unknown,
  fallbackMessage = "Something went wrong. Please try again."
) {
  const err = error as AxiosError<{ message?: string }>;
  const errorMessage =
    err.response?.data?.message || err.message || fallbackMessage;
  toast.error(errorMessage);
}
