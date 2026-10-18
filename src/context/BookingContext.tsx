import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Booking, CSATFeedback } from '../types';
import { useAuth } from './AuthContext';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type CreateBookingInput = {
  tourId: string;
  tourTitle: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: Booking['passengers'];
  totalPrice: number;
  singleRoomCount: number;
  addonCodes: string[];
  paymentMethod: Booking['paymentMethod'];
  paymentStatus: 'unpaid';
  contactEmail: string;
  contactPhone: string;
  specialRequests?: string;
};

interface BookingContextType {
  bookings: Booking[];
  activeBooking: Booking | null;
  setActiveBooking: (booking: Booking | null) => void;
  createBooking: (data: CreateBookingInput) => Promise<Booking>;
  submitCSAT: (feedback: CSATFeedback) => Promise<void>;
  cancelBooking: (id: string) => Promise<void>;
  simulatePayment: (bookingCode: string) => Promise<Booking>;
}

type BookingRow = {
  id: string;
  booking_code: string;
  preferred_payment_method?: Booking['paymentMethod'];
  tour_id: string;
  departure_date: string;
  adults: number;
  children: number;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  subtotal: number | string;
  booking_status: string;
  payment_status: Booking['paymentStatus'];
  created_at: string;
  tours?: { title?: string; destination?: string; duration?: string } | null;
  booking_travelers?: Array<{ full_name: string; nationality: string | null; passport_expiry: string | null }>;
};

function toBooking(row: BookingRow): Booking {
  const travelerRows = row.booking_travelers || [];
  const days = Number(row.tours?.duration?.match(/(\d+)\s*Ngày/i)?.[1] || 1);
  const departure = new Date(`${row.departure_date}T12:00:00`);
  departure.setDate(departure.getDate() + Math.max(0, days - 1));
  const status: Booking['status'] = row.booking_status === 'completed'
    ? 'completed'
    : row.booking_status === 'in_progress'
      ? 'ongoing'
      : row.booking_status === 'confirmed'
        ? 'confirmed'
        : row.booking_status === 'cancelled' || row.booking_status === 'rejected'
          ? 'cancelled'
          : 'pending';
  return {
    id: row.booking_code,
    dbId: row.id,
    tourId: row.tour_id,
    tourTitle: row.tours?.title || 'Tour VORA',
    destination: row.tours?.destination || '',
    departureDate: row.departure_date,
    returnDate: departure.toISOString().slice(0, 10),
    pnrCode: '',
    hotelVoucherCode: '',
    passengers: travelerRows.map((traveler, index) => ({
      fullName: traveler.full_name,
      passportNumber: '',
      passportExpiry: traveler.passport_expiry || '',
      dob: '',
      gender: 'other' as const,
      nationality: traveler.nationality || '',
      isLead: index === 0,
    })),
    totalPrice: Number(row.subtotal),
    paymentMethod: row.preferred_payment_method || 'bank_transfer',
    paymentStatus: row.payment_status,
    bookingDate: row.created_at.slice(0, 10),
    driverInfo: { name: '', phone: '', licensePlate: '', pickupSign: '' },
    guideInfo: { name: '', phone: '', zalo: '' },
    status,
    csatReviewed: false,
  };
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);

  const refreshBookings = useCallback(async (): Promise<Booking[]> => {
    if (!supabase || !user) {
      setBookings([]);
      setActiveBooking(null);
      return [];
    }
    const { data, error } = await supabase
      .from('bookings')
      .select('id,booking_code,user_id,tour_id,departure_date,adults,children,contact_name,contact_email,contact_phone,subtotal,booking_status,payment_status,preferred_payment_method,created_at,tours(title,destination,duration),booking_travelers(full_name,nationality,passport_expiry)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    if (error) {
      console.error('Không tải được lịch sử đặt tour:', error.message);
      throw error;
    }
    const mapped = ((data || []) as unknown as BookingRow[]).map(toBooking);
    setBookings(mapped);
    setActiveBooking((current) => current ? mapped.find((booking) => booking.id === current.id) || mapped[0] || null : mapped[0] || null);
    return mapped;
  }, [user]);

  useEffect(() => {
    void refreshBookings().catch(() => undefined);
  }, [refreshBookings]);

  const createBooking = async (data: CreateBookingInput) => {
    if (!supabase || !isSupabaseConfigured) throw new Error('Chưa cấu hình kết nối Supabase.');
    if (!user) throw new Error('Vui lòng đăng nhập trước khi gửi yêu cầu đặt tour.');
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.tourId)) {
      throw new Error('Tour đang hiển thị là dữ liệu mẫu hoặc chưa đồng bộ. Vui lòng tải lại danh sách tour rồi thử lại.');
    }
    const { data: row, error } = await supabase.rpc('create_vora_booking', {
      p_tour_id: data.tourId,
      p_departure_date: data.departureDate,
      p_contact_name: data.passengers[0]?.fullName?.trim() || user.fullName,
      p_contact_email: data.contactEmail.trim(),
      p_contact_phone: data.contactPhone.trim(),
      p_special_requests: data.specialRequests || null,
      p_payment_method: data.paymentMethod,
      p_single_room_count: data.singleRoomCount,
      p_addons: data.addonCodes,
      p_travelers: data.passengers.map((passenger) => ({
        full_name: passenger.fullName.trim(),
        nationality: passenger.nationality || 'Chưa cung cấp',
        passport_expiry: passenger.passportExpiry || null,
        traveler_type: 'adult',
      })),
    });
    if (error) throw error;
    const created = toBooking(row as unknown as BookingRow);
    const refreshed = await refreshBookings();
    const saved = refreshed.find((booking) => booking.dbId === created.dbId || booking.id === created.id) || created;
    setActiveBooking(saved);
    return saved;
  };

  const simulatePayment = async (bookingCode: string) => {
    if (!supabase || !isSupabaseConfigured || !user) {
      throw new Error('Vui lòng đăng nhập và kiểm tra kết nối Supabase.');
    }
    const { data, error } = await supabase.rpc('simulate_vora_payment', {
      p_booking_code: bookingCode,
    });
    if (error) throw error;
    await refreshBookings();
    const row = data as unknown as BookingRow;
    const paidBooking = toBooking(row);
    const refreshed = await refreshBookings();
    const saved = refreshed.find((booking) => booking.id === bookingCode) || {
      ...paidBooking,
      paymentStatus: 'paid' as const,
    };
    setActiveBooking(saved);
    return saved;
  };

  const submitCSAT = async (feedback: CSATFeedback) => {
    if (!supabase || !user) throw new Error('Vui lòng đăng nhập để gửi đánh giá.');
    const booking = bookings.find((item) => item.id === feedback.bookingId);
    if (!booking?.dbId || booking.status !== 'completed') throw new Error('Chỉ có thể đánh giá booking đã hoàn thành trong hệ thống.');
    const serviceScore = Math.round((feedback.ratingFlight + feedback.ratingHotel + feedback.ratingGuide + feedback.ratingImmigrationGuide) / 4);
    const { error } = await supabase.from('csat_reviews').insert({
      user_id: user.id,
      booking_id: booking.dbId,
      overall_score: feedback.ratingOverall,
      service_score: serviceScore,
      support_score: feedback.ratingGuide,
      value_score: feedback.ratingHotel,
      comments: feedback.comment,
    });
    if (error) throw error;
    setBookings((current) => current.map((item) => item.id === feedback.bookingId ? { ...item, csatReviewed: true } : item));
  };

  const cancelBooking = async (id: string) => {
    if (!supabase || !user) throw new Error('Vui lòng đăng nhập để gửi yêu cầu hủy tour.');
    const booking = bookings.find((item) => item.id === id);
    if (!booking?.dbId) throw new Error('Không tìm thấy mã đơn trong dữ liệu trực tuyến.');
    const { error } = await supabase
      .from('bookings')
      .update({ booking_status: 'cancelled' })
      .eq('id', booking.dbId)
      .eq('user_id', user.id)
      .eq('booking_status', 'pending');
    if (error) throw error;
    await refreshBookings();
  };

  return (
    <BookingContext.Provider value={{ bookings, activeBooking, setActiveBooking, createBooking, submitCSAT, cancelBooking, simulatePayment }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within a BookingProvider');
  return context;
};
