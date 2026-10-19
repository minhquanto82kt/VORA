export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passportNumber: string;
  passportExpiry: string; // YYYY-MM-DD
  nationality: string;
  avatar?: string;
  companions: Companion[];
  rewardPoints: number;
  /** Set from trusted Supabase app_metadata; do not derive from user-editable metadata. */
  role?: string;
}

export interface Companion {
  id: string;
  fullName: string;
  relation: string;
  passportNumber: string;
  passportExpiry: string;
  nationality: string;
  phone?: string;
}

export interface FlightDetail {
  airline: string;
  flightNumberOutbound: string;
  flightNumberReturn: string;
  route: string; // e.g. SGN ⇄ SIN
  departureTime: string;
  arrivalTime: string;
  baggage: string; // e.g. 23kg ký gửi + 7kg xách tay
  class: string;
}

export interface HotelDetail {
  name: string;
  stars: number;
  location: string;
  roomType: string;
  amenities: string[];
  checkInTime: string;
  checkOutTime: string;
  breakfastIncluded: boolean;
}

export interface TransferDetail {
  vehicleType: string; // e.g. Xe riêng 7 chỗ đón tiễn
  pickupAirport: string;
  dropoffHotel: string;
  includedTrips: string; // e.g. 2 chiều sân bay + các điểm theo lịch trình
  driverNote: string;
}

export interface GuideDetail {
  name: string;
  languages: string[];
  role: string; // e.g. HDV bản địa tiếng Việt 24/7
  phone: string;
  avatar: string;
  experienceYears: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  highlights: string[];
  meals: string;
  stay: string;
}

export interface ImmigrationGuide {
  country: string;
  systemName: string; // e.g. Singapore Arrival Card (SGAC)
  officialUrl: string;
  requiredTimeframe: string; // e.g. Trong vòng 3 ngày trước khi hạ cánh
  steps: {
    stepNumber: number;
    title: string;
    description: string;
    vietnameseTranslation: string;
    sampleValue: string;
    tip: string;
  }[];
  requiredDocuments: string[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  destination: string;
  duration: string; // e.g. 4 Ngày 3 Đêm
  image: string;
  pricePerPerson: number; // VND
  rating: number;
  reviewCount: number;
  tagline: string;
  flight: FlightDetail;
  hotel: HotelDetail;
  transfer: TransferDetail;
  guide: GuideDetail;
  itinerary: ItineraryDay[];
  immigrationGuide: ImmigrationGuide;
  highlights: string[];
  departureDates: string[];
}

export interface Passenger {
  fullName: string;
  passportNumber: string;
  passportExpiry: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  nationality: string;
  isLead: boolean;
}

export interface Booking {
  id: string;
  dbId?: string;
  tourId: string;
  tourTitle: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  pnrCode: string;
  hotelVoucherCode: string;
  passengers: Passenger[];
  totalPrice: number;
  paymentMethod: 'vnpay' | 'momo' | 'card' | 'bank_transfer';
  paymentStatus: 'unpaid' | 'pending' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';
  bookingDate: string;
  driverInfo: {
    name: string;
    phone: string;
    licensePlate: string;
    pickupSign: string;
  };
  guideInfo: {
    name: string;
    phone: string;
    zalo: string;
  };
  status: 'pending' | 'upcoming' | 'ongoing' | 'completed' | 'cancelled' | 'confirmed';
  csatReviewed?: boolean;
}

export interface CSATFeedback {
  bookingId: string;
  tourId: string;
  ratingOverall: number;
  ratingFlight: number;
  ratingHotel: number;
  ratingGuide: number;
  ratingImmigrationGuide: number;
  comment: string;
  createdAt: string;
}
