import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Calendar, Users } from 'lucide-react';
import { Destination } from '../types';
import { useBooking } from '../hooks/useBooking';
import BookingForm from '../components/BookingForm';

const BookingPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const destination = location.state?.destination as Destination;
  const { currentBooking, isLoading, initializeBooking, updateTravelers, confirmBooking } = useBooking();

  useEffect(() => {
    if (!destination) {
      navigate('/');
      return;
    }
    initializeBooking(destination);
  }, [destination, navigate, initializeBooking]);

  const handleSubmit = async (travelers: any[]) => {
    updateTravelers(travelers);
    const success = await confirmBooking();
    if (success) {
      navigate('/confirmation', { state: { booking: currentBooking, travelers } });
    }
  };

  if (!destination || !currentBooking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-sky-600 mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to search</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Complete Your Booking</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Details */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Booking Summary</h2>
              
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded text-sm font-medium">
                    {destination.type.charAt(0).toUpperCase() + destination.type.slice(1)}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{destination.name}</h3>
                  <div className="flex items-center space-x-1 text-gray-500 mb-2">
                    <MapPin className="h-4 w-4" />
                    <span>{destination.country}</span>
                  </div>
                  <div className="flex items-center space-x-1 mb-4">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm">{destination.rating}</span>
                    <span className="text-sm text-gray-500">({destination.reviews} reviews)</span>
                  </div>
                </div>
                
                {/* Pricing */}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Base price</span>
                    <span>${destination.price}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Taxes & fees</span>
                    <span>${Math.round(destination.price * 0.1)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span className="text-sky-600">${destination.price + Math.round(destination.price * 0.1)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Traveler Information</h2>
              <BookingForm
                onSubmit={handleSubmit}
                guestCount={2}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;