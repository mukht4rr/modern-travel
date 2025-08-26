import { useState, useCallback } from 'react';
import { BookingData, TravelerInfo, Destination } from '../types';

export const useBooking = () => {
  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const initializeBooking = useCallback((destination: Destination) => {
    const bookingId = `TRV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setCurrentBooking({
      destination,
      travelers: [],
      totalPrice: destination.price,
      bookingId
    });
  }, []);

  const updateTravelers = useCallback((travelers: TravelerInfo[]) => {
    setCurrentBooking(prev => prev ? { ...prev, travelers } : null);
  }, []);

  const confirmBooking = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    return true;
  }, []);

  const resetBooking = useCallback(() => {
    setCurrentBooking(null);
  }, []);

  return {
    currentBooking,
    isLoading,
    initializeBooking,
    updateTravelers,
    confirmBooking,
    resetBooking
  };
};