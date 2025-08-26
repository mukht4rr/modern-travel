import React, { useState } from 'react';
import { User, Mail, Phone, Calendar } from 'lucide-react';
import { TravelerInfo } from '../types';

interface BookingFormProps {
  onSubmit: (travelers: TravelerInfo[]) => void;
  guestCount: number;
  isLoading?: boolean;
}

const BookingForm: React.FC<BookingFormProps> = ({ onSubmit, guestCount, isLoading }) => {
  const [travelers, setTravelers] = useState<TravelerInfo[]>(
    Array.from({ length: guestCount }, () => ({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: ''
    }))
  );

  const updateTraveler = (index: number, field: keyof TravelerInfo, value: string) => {
    const updatedTravelers = [...travelers];
    updatedTravelers[index] = { ...updatedTravelers[index], [field]: value };
    setTravelers(updatedTravelers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(travelers);
  };

  const isFormValid = travelers.every(traveler => 
    traveler.firstName && traveler.lastName && traveler.email && traveler.phone && traveler.dateOfBirth
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {travelers.map((traveler, index) => (
        <div key={index} className="bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Traveler {index + 1} {index === 0 && '(Primary Contact)'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="inline h-4 w-4 mr-1" />
                First Name *
              </label>
              <input
                type="text"
                value={traveler.firstName}
                onChange={(e) => updateTraveler(index, 'firstName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="inline h-4 w-4 mr-1" />
                Last Name *
              </label>
              <input
                type="text"
                value={traveler.lastName}
                onChange={(e) => updateTraveler(index, 'lastName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="inline h-4 w-4 mr-1" />
                Email *
              </label>
              <input
                type="email"
                value={traveler.email}
                onChange={(e) => updateTraveler(index, 'email', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="inline h-4 w-4 mr-1" />
                Phone Number *
              </label>
              <input
                type="tel"
                value={traveler.phone}
                onChange={(e) => updateTraveler(index, 'phone', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="inline h-4 w-4 mr-1" />
                Date of Birth *
              </label>
              <input
                type="date"
                value={traveler.dateOfBirth}
                onChange={(e) => updateTraveler(index, 'dateOfBirth', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                required
              />
            </div>
          </div>
        </div>
      ))}

      <div className="pt-6">
        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-colors ${
            isFormValid && !isLoading
              ? 'bg-sky-600 hover:bg-sky-700 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isLoading ? 'Processing...' : 'Complete Booking'}
        </button>
      </div>
    </form>
  );
};

export default BookingForm;