export interface BookingCoordinates {
  latitude: number;
  longitude: number;
}

export interface BookingLocation {
  coordinates: BookingCoordinates;
  address: string;
  city: string;
  state: string;
  country: string;
}

export interface BookingImage {
  _id: string;
  url: string;
  publicId: string;
}

export interface BookingCustomer {
  _id: string;
  name: string;
  email: string;
  isVerified: boolean;
  hasAccess: boolean;
  role: "user" | "vendor" | "admin";
}

export interface BookingVenue {
  _id: string;
  vendor: string;
  name: string;
  category: string;
  pricePerHour: number;
  location: BookingLocation;
  images: BookingImage[];
}

export type BookingStatus =
  "pending" | "confirmed" | "completed" | "cancelled" | "expired";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type PaymentMethod =
  "stripe" | "paypal" | "cash" | "card" | "bank_transfer" | null;

export interface AdminBooking {
  _id: string;

  customer: BookingCustomer;

  vendor: string;

  venue: BookingVenue;

  bookingDate: string;

  startTime: string;

  endTime: string;

  duration: number;

  pricePerHour: number;

  totalAmount: number;

  status: BookingStatus;

  paymentStatus: PaymentStatus;

  paymentId: string | null;

  paymentMethod: PaymentMethod;

  expiresAt: string;

  createdAt: string;

  updatedAt: string;

  __v?: number;
}
