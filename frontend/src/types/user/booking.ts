import type { Venue } from "@/types/vendor/venue";

export interface Booking {
  _id: string;
  customer: string;
  vendor: { _id: string; name: string; email: string };
  venue: Venue;
  bookingDate: string;
  startTime: string;
  endTime: string;
  duration: number;
  pricePerHour: number;
  totalAmount: number;
  status:
    "pending" | "confirmed" | "cancelled" | "completed" | "expired" | null;
  paymentStatus: "pending" | "paid" | "failed" | "refunded" | null;
  paymentId: string | null;
  paymentMethod: "stripe" | "cash" | "jazzcash" | "easypaisa" | null;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}
