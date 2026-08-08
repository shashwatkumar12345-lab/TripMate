export type UserRole = 'traveler' | 'agency' | 'admin';

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  bio?: string;
  phone?: string;
  age?: string;
  gender?: string;
  emergencyContact?: string;
  dietary?: string;
  idVerified?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Agency {
  uid: string;
  name: string;
  rating: number;
  verified: boolean;
  description: string;
  location: string;
  logo?: string;
}

export interface Trip {
  id: string;
  title: string;
  dest: string;
  price: string;
  img: string;
  type: 'Beach' | 'Mountains' | 'Spiritual' | 'Adventure' | 'City';
  agencyId: string;
  agencyName: string;
  overview: string;
  rating: number;
  itinerary: { day: number; title: string; desc: string }[];
  costBreakdown: { item: string; cost: string }[];
  createdAt: string;
}

export interface TripRequest {
  id: string;
  travelerId: string;
  travelerName: string;
  destination: string;
  date: string;
  people: number;
  budget: string;
  requirements: string;
  status: 'Pending' | 'Bids Received' | 'Completed';
  timestamp: string;
}

export interface Bid {
  id: string;
  requestId: string;
  agencyId: string;
  agencyName: string;
  agencyRating: number;
  price: string;
  message: string;
  inclusions: string[];
  exclusions: string[];
  status: 'Pending' | 'Accepted' | 'Rejected';
  timestamp: string;
}

export interface Booking {
  id: string;
  tripId: string;
  travelerId: string;
  agencyId: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  bookingDate: string;
  travelDate: string;
  totalPrice: string;
}

export interface Review {
  id: string;
  tripId: string;
  travelerId: string;
  travelerName: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
}
