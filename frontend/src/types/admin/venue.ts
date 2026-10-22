export type VenueVendor = {
  _id: string;
  name: string;
  email: string;
  isVerified: boolean;
  hasAccess: boolean;
  role: "vendor";
};

export type AdminVenue = {
  _id: string;
  vendor: VenueVendor;

  name: string;
  description: string;
  category: string;
  pricePerHour: number;

  images: {
    _id?: string;
    url: string;
    publicId: string;
  }[];

  facilities: string[];

  location: {
    coordinates: {
      latitude: number;
      longitude: number;
    };
    address: string;
    city: string;
    state: string;
    country: string;
  };

  operatingHours: Record<
    string,
    {
      isOpen: boolean;
      openTime: string | null;
      closeTime: string | null;
    }
  >;

  bookingSettings: {
    slotDuration: number;
    minBookingDuration: number;
    maxBookingDuration: number;
  };

  isActive: boolean;
  isApproved: boolean;

  createdAt: string;
  updatedAt: string;
};
