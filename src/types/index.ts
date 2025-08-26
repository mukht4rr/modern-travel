export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  type: 'flight' | 'hotel' | 'tour';
}

export interface SearchFilters {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  type: 'flight' | 'hotel' | 'tour' | 'all';
  priceRange: [number, number];
  rating: number;
}

export interface BookingData {
  destination: Destination;
  travelers: TravelerInfo[];
  totalPrice: number;
  bookingId: string;
}

export interface TravelerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
}

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}