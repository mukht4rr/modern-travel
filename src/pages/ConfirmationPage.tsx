import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Mail, Home } from 'lucide-react';

const ConfirmationPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking, travelers } = location.state || {};

  if (!booking) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Header */}
        <div className="text-center mb-12">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
          <p className="text-xl text-gray-600">
            Your trip to {booking.destination.name} has been successfully booked.
          </p>
        </div>

        {/* Booking Details */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-sky-500 to-cyan-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">Booking Confirmation</h2>
            <p className="text-sky-100">Booking ID: {booking.bookingId}</p>
          </div>
          
          <div className="p-6">
            {/* Destination Details */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Details</h3>
              <div className="flex items-start space-x-4">
                <img
                  src={booking.destination.image}
                  alt={booking.destination.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900">{booking.destination.name}</h4>
                  <p className="text-gray-600">{booking.destination.country}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    {booking.destination.type.charAt(0).toUpperCase() + booking.destination.type.slice(1)} Package
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-sky-600">${booking.totalPrice + Math.round(booking.totalPrice * 0.1)}</p>
                  <p className="text-sm text-gray-500">Total Amount</p>
                </div>
              </div>
            </div>

            {/* Travelers */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Travelers</h3>
              <div className="space-y-3">
                {travelers.map((traveler: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">
                        {traveler.firstName} {traveler.lastName}
                        {index === 0 && <span className="text-sm text-sky-600 ml-2">(Primary Contact)</span>}
                      </p>
                      <p className="text-sm text-gray-600">{traveler.email}</p>
                    </div>
                    <div className="text-sm text-gray-500">
                      Born: {new Date(traveler.dateOfBirth).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What's Next?</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-sky-500 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900">Confirmation Email</p>
                    <p className="text-sm text-gray-600">
                      We've sent a detailed confirmation to your email address.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Download className="h-5 w-5 text-sky-500 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900">Travel Documents</p>
                    <p className="text-sm text-gray-600">
                      Your tickets and vouchers will be available for download 24 hours before departure.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <button className="flex-1 bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                <Download className="h-5 w-5" />
                <span>Download Confirmation</span>
              </button>
              <button 
                onClick={() => navigate('/')}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
              >
                <Home className="h-5 w-5" />
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="text-center mt-8 p-6 bg-white rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h3>
          <p className="text-gray-600 mb-4">
            Our support team is available 24/7 to assist you with your booking.
          </p>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 justify-center">
            <a
              href="tel:+1-800-TRAVEL"
              className="text-sky-600 hover:text-sky-700 font-medium"
            >
              📞 +1-800-TRAVEL
            </a>
            <a
              href="mailto:support@travelbook.com"
              className="text-sky-600 hover:text-sky-700 font-medium"
            >
              ✉️ support@travelbook.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;