import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Plane, Building, Camera } from 'lucide-react';
import { Destination } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface TravelCardProps {
  destination: Destination;
}

const TravelCard: React.FC<TravelCardProps> = ({ destination }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flight':
        return <Plane className="h-4 w-4" />;
      case 'hotel':
        return <Building className="h-4 w-4" />;
      case 'tour':
        return <Camera className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'flight':
        return 'Flight';
      case 'hotel':
        return 'Hotel';
      case 'tour':
        return 'Tour Package';
      default:
        return 'Travel';
    }
  };

  const handleBookNow = () => {
    navigate('/booking', { state: { destination } });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="relative overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
          {getTypeIcon(destination.type)}
          <span>{getTypeLabel(destination.type)}</span>
        </div>
        <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm font-semibold">
          ${destination.price}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-1 text-gray-500">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{destination.country}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium">{destination.rating}</span>
            <span className="text-sm text-gray-500">({destination.reviews})</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">{destination.name}</h3>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-sky-600">${destination.price}</span>
            <span className="text-gray-500 text-sm ml-1">per person</span>
          </div>
          <button
            onClick={handleBookNow}
            className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            {t('common.bookNow')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TravelCard;