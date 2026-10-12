import React, { createContext, useContext, useState, useEffect } from 'react';
import { Booking, CSATFeedback } from '../types';

interface BookingContextType {
  bookings: Booking[];
  activeBooking: Booking | null;
  setActiveBooking: (booking: Booking | null) => void;
  createBooking: (newBookingData: Omit<Booking, 'id' | 'pnrCode' | 'hotelVoucherCode' | 'bookingDate' | 'status'>) => Booking;
  submitCSAT: (feedback: CSATFeedback) => void;
  cancelBooking: (id: string) => void;
}

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'BK-VORA-8892',
    tourId: 'tour-singapore-01',
    tourTitle: 'Tour Tự Túc Singapore: Marina Bay & Gardens by the Bay',
    destination: 'Singapore',
    departureDate: '2026-11-15',
    returnDate: '2026-11-18',
    pnrCode: 'VN-SG6829',
    hotelVoucherCode: 'JEN-SIN-99120',
    totalPrice: 23980000,
    paymentMethod: 'vnpay',
    paymentStatus: 'paid',
    bookingDate: '2026-10-10',
    passengers: [
      {
        fullName: 'TO MINH QUAN',
        passportNumber: 'C8921472',
        passportExpiry: '2031-08-15',
        dob: '1990-05-18',
        gender: 'male',
        nationality: 'Việt Nam',
        isLead: true
      },
      {
        fullName: 'NGUYEN THI MAI PHUONG',
        passportNumber: 'C7481920',
        passportExpiry: '2030-11-20',
        dob: '1992-09-24',
        gender: 'female',
        nationality: 'Việt Nam',
        isLead: false
      }
    ],
    driverInfo: {
      name: 'Michael Tan (Tài xế VORA Singapore)',
      phone: '+65 8234 5678',
      licensePlate: 'SG-ALPHARD-888',
      pickupSign: 'VORA ĐÓN: GIA ĐÌNH TO MINH QUAN'
    },
    guideInfo: {
      name: 'Kenji Nguyễn (HDV bản địa)',
      phone: '+65 9123 4567',
      zalo: 'zalo.me/kenji_vora_sing'
    },
    status: 'upcoming'
  },
  {
    id: 'BK-VORA-7714',
    tourId: 'tour-korea-02',
    tourTitle: 'Tour Tự Túc Hàn Quốc: Seoul & Đảo Nami, Làng Cổ Hanok',
    destination: 'Hàn Quốc',
    departureDate: '2026-09-10',
    returnDate: '2026-09-15',
    pnrCode: 'OZ-ICN-3419',
    hotelVoucherCode: 'LOTTE-L7-8841',
    totalPrice: 14500000,
    paymentMethod: 'momo',
    paymentStatus: 'paid',
    bookingDate: '2026-08-25',
    passengers: [
      {
        fullName: 'TO MINH QUAN',
        passportNumber: 'C8921472',
        passportExpiry: '2031-08-15',
        dob: '1990-05-18',
        gender: 'male',
        nationality: 'Việt Nam',
        isLead: true
      }
    ],
    driverInfo: {
      name: 'Kim Jin-woo',
      phone: '+82 10 5544 3322',
      licensePlate: '12-KA-9912',
      pickupSign: 'VORA: TO MINH QUAN'
    },
    guideInfo: {
      name: 'Minh Trang',
      phone: '+82 10 9876 5432',
      zalo: 'zalo.me/minhtrang_seoul'
    },
    status: 'completed',
    csatReviewed: false
  }
];

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('vora_bookings');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return INITIAL_BOOKINGS;
  });

  const [activeBooking, setActiveBooking] = useState<Booking | null>(bookings[0] || null);

  useEffect(() => {
    localStorage.setItem('vora_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const createBooking = (newBookingData: Omit<Booking, 'id' | 'pnrCode' | 'hotelVoucherCode' | 'bookingDate' | 'status'>): Booking => {
    const randomPnrNumber = Math.floor(1000 + Math.random() * 9000);
    const pnrPrefix = newBookingData.destination === 'Singapore' ? 'VN-SG' : newBookingData.destination === 'Nhật Bản' ? 'NH-JP' : 'OZ-KR';
    
    const newBooking: Booking = {
      ...newBookingData,
      id: `BK-VORA-${Math.floor(1000 + Math.random() * 9000)}`,
      pnrCode: `${pnrPrefix}${randomPnrNumber}`,
      hotelVoucherCode: `VORA-HOTEL-${Math.floor(10000 + Math.random() * 90000)}`,
      bookingDate: new Date().toISOString().split('T')[0],
      status: 'upcoming',
      csatReviewed: false
    };

    setBookings(prev => [newBooking, ...prev]);
    setActiveBooking(newBooking);
    return newBooking;
  };

  const submitCSAT = (feedback: CSATFeedback) => {
    setBookings(prev =>
      prev.map(b => (b.id === feedback.bookingId ? { ...b, csatReviewed: true } : b))
    );
    try {
      const savedFeedback = JSON.parse(localStorage.getItem('vora_feedbacks') || '[]');
      savedFeedback.push(feedback);
      localStorage.setItem('vora_feedbacks', JSON.stringify(savedFeedback));
    } catch {
      // ignore
    }
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
    if (activeBooking && activeBooking.id === id) {
      setActiveBooking(null);
    }
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        activeBooking,
        setActiveBooking,
        createBooking,
        submitCSAT,
        cancelBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
