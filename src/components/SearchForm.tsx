import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Users, MapPin } from 'lucide-react';
import { SearchFilters } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface SearchFormProps {
  onSearch?: (filters: SearchFilters) => void;
  initialFilters?: Partial<SearchFilters>;
  compact?: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, initialFilters, compact = false }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [filters, setFilters] = useState<SearchFilters>({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 2,
    type: 'all',
    priceRange: [0, 5000],
    rating: 0,
    ...initialFilters
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(filters);
    } else {
      navigate('/search', { state: { filters } });
    }
  };

  const inputClasses = `w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors ${compact ? 'py-2 text-sm' : ''}`;

  return (
    <div className={`bg-white rounded-2xl shadow-xl p-6 ${compact ? 'p-4' : 'lg:p-8'}`}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-2">
            <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline h-4 w-4 mr-1" />
              {t('search.destination')}
            </label>
            <input
              type="text"
              id="destination"
              value={filters.destination}
              onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
              placeholder={t('search.placeholder')}
              className={inputClasses}
            />
          </div>
          
          <div>
            <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="inline h-4 w-4 mr-1" />
              {t('search.checkin')}
            </label>
            <input
              type="date"
              id="checkIn"
              value={filters.checkIn}
              onChange={(e) => setFilters({ ...filters, checkIn: e.target.value })}
              className={inputClasses}
            />
          </div>
          
          <div>
            <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="inline h-4 w-4 mr-1" />
              {t('search.checkout')}
            </label>
            <input
              type="date"
              id="checkOut"
              value={filters.checkOut}
              onChange={(e) => setFilters({ ...filters, checkOut: e.target.value })}
              className={inputClasses}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="inline h-4 w-4 mr-1" />
             {t('search.guests')}
            </label>
            <select
              id="guests"
              value={filters.guests}
              onChange={(e) => setFilters({ ...filters, guests: parseInt(e.target.value) })}
              className={inputClasses}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <select
              id="type"
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value as any })}
              className={inputClasses}
            >
              <option value="all">All</option>
              <option value="flight">Flights</option>
              <option value="hotel">Hotels</option>
              <option value="tour">Tours</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              type="submit"
              className={`w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center space-x-2 ${compact ? 'px-4 py-2 text-sm' : 'px-6 py-3'}`}
            >
              <Search className={`${compact ? 'h-4 w-4' : 'h-5 w-5'}`} />
              <span>{t('search.search')}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;