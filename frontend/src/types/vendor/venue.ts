export type DayOperatingHours = {
  isOpen: boolean;
  openTime: string | null;
  closeTime: string | null;
};

export type OperatingHours = {
  monday: DayOperatingHours;
  tuesday: DayOperatingHours;
  wednesday: DayOperatingHours;
  thursday: DayOperatingHours;
  friday: DayOperatingHours;
  saturday: DayOperatingHours;
  sunday: DayOperatingHours;
};

export interface Venue {
  _id: string;
  vendor: string;

  name: string;
  description: string;
  category: string;

  pricePerHour: number;

  images: {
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

  operatingHours: OperatingHours;

  bookingSettings: {
    slotDuration: number;
    minBookingDuration: number;
    maxBookingDuration: number;
  };

  isActive: boolean;
  isApproved: boolean;

  createdAt: string;
  updatedAt: string;
}

export type AddVenueFormValues = {
  name: string;
  description: string;
  category: string;
  pricePerHour: number;
  images: File[];
  facilities: string[];
  address: string;
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
};

export interface EditVenueFormValues {
  name: string;
  description: string;
  category: string;
  pricePerHour: number;

  address: string;
  city: string;
  state: string;
  country: string;

  latitude: number;
  longitude: number;

  facilities: string[];

  isActive: boolean;
}
