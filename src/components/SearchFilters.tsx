import React from 'react';
import { Star, DollarSign, Calendar } from 'lucide-react';
import { SearchFilters as SearchFiltersType } from '../types';

interface SearchFiltersProps {
  filters: SearchFiltersType;
  onFiltersChange: (filters: SearchFiltersType) => void;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ filters, onFiltersChange }) => {
  const handlePriceChange = (index: number, value: string) => {
    const newPriceRange = [...filters.priceRange] as [number, number];
    newPriceRange[index] = parseInt(value) || 0;
    onFiltersChange({ ...filters, priceRange: newPriceRange });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Filters</h3>
      
      {/* Type Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Travel Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'flight', label: 'Flights' },
            { value: 'hotel', label: 'Hotels' },
            { value: 'tour', label: 'Tours' }
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onFiltersChange({ ...filters, type: value as any })}
              className={`p-3 text-sm font-medium rounded-lg border transition-colors ${
                filters.type === value
                  ? 'bg-sky-50 border-sky-500 text-sky-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          <DollarSign className="inline h-4 w-4 mr-1" />
          Price Range
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Min</label>
            <input
              type="number"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(0, e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Max</label>
            <input
              type="number"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(1, e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="5000"
            />
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          <Star className="inline h-4 w-4 mr-1" />
          Minimum Rating
        </label>
        <div className="space-y-2">
          {[4.5, 4.0, 3.5, 3.0, 0].map((rating) => (
            <button
              key={rating}
              onClick={() => onFiltersChange({ ...filters, rating })}
              className={`w-full p-2 text-left text-sm rounded-lg transition-colors flex items-center ${
                filters.rating === rating
                  ? 'bg-sky-50 text-sky-700'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                {rating === 0 ? (
                  <span>Any Rating</span>
                ) : (
                  <>
                    {[...Array(Math.floor(rating))].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                    {rating % 1 !== 0 && (
                      <Star className="h-4 w-4 text-yellow-400 fill-current opacity-50" />
                    )}
                    <span className="ml-2">{rating}+ Stars</span>
                  </>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => onFiltersChange({
          destination: filters.destination,
          checkIn: filters.checkIn,
          checkOut: filters.checkOut,
          guests: filters.guests,
          type: 'all',
          priceRange: [0, 5000],
          rating: 0
        })}
        className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default SearchFilters;