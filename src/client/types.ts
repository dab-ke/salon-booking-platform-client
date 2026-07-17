export interface ClientService {
  id: string;
  name: string;
  duration: string;
  price: number;
  currency: string;
}

export interface BusinessListing {
  id: string;
  name: string;
  type: "Barbershop" | "Hair Salon" | "Nail Art" | "Spa";
  distance: string;
  location: string;
  rating: number;
  reviews: number;
  image: string;
  logo?: string;
  coverImage: string;
  description: string;
  openUntil: string;
  isOpen: boolean;
  isTopRated: boolean;
  tags: string[];
  whatsapp: string;
  services: ClientService[];
}

export interface ClientAppointment {
  id: string;
  salonId: string;
  salonName: string;
  salonAddress: string;
  salonImage: string;
  serviceName: string;
  staffName: string;
  staffRole: string;
  dateLabel: string;
  dateContext: string;
  month: string;
  day: string;
  timeStart: string;
  timeEnd: string;
  price: number;
  priceLabel: string;
  status: "upcoming" | "completed" | "cancelled";
  confirmationStatus: "confirmed" | "pending";
}

export interface FavoriteListing {
  id: string;
  salonId: string;
  name: string;
  type: "Barbershop" | "Hair Salon" | "Nail Art" | "Spa";
  location: string;
  distance: string;
  rating: number;
  image: string;
  tags: string[];
  whatsapp: string;
}

export interface ClientUser {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  memberSince: string;
  isPremium: boolean;
}

export interface PaymentMethod {
  id: string;
  brand: string;
  last4: string;
  expiry: string;
  isDefault: boolean;
}

export interface ClientPreferences {
  emailNotifications: boolean;
  smsReminders: boolean;
  darkMode: boolean;
}
