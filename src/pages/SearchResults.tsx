import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Filter } from 'lucide-react';
import { Destination, SearchFilters } from '../types';
import SearchForm from '../components/SearchForm';
import FilterComponent from '../components/SearchFilters';
import TravelCard from '../components/TravelCard';

const SearchResults: React.FC = () => {
  const location = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 2,
    type: 'all',
    priceRange: [0, 5000],
    rating: 0,
    ...(location.state?.filters || {})
  });

  // Mock search results - in a real app, this would come from an API
  const allResults: Destination[] = [
    {
      id: '1',
      name: 'Santorini Paradise Resort',
      country: 'Greece',
      image: 'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 1200,
      rating: 4.8,
      reviews: 2341,
      type: 'hotel'
    },
    {
      id: '2',
      name: 'Bali Cultural Tour',
      country: 'Indonesia',
      image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 800,
      rating: 4.7,
      reviews: 1892,
      type: 'tour'
    },
    {
      id: '3',
      name: 'Tokyo Direct Flight',
      country: 'Japan',
      image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 950,
      rating: 4.6,
      reviews: 892,
      type: 'flight'
    },
    {
      id: '4',
      name: 'Maldives Luxury Villa',
      country: 'Maldives',
      image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 2200,
      rating: 4.9,
      reviews: 1567,
      type: 'hotel'
    },
    {
      id: '5',
      name: 'Paris City Break',
      country: 'France',
      image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 650,
      rating: 4.5,
      reviews: 3241,
      type: 'tour'
    },
    {
      id: '6',
      name: 'Dubai Premium Hotel',
      country: 'UAE',
      image: 'https://images.pexels.com/photos/162031/dubai-tower-arab-khalifa-162031.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 1800,
      rating: 4.8,
      reviews: 2876,
      type: 'hotel'
    }
  ];

  const filteredResults = allResults.filter(result => {
    // Filter by type
    if (filters.type !== 'all' && result.type !== filters.type) return false;
    
    // Filter by price range
    if (result.price < filters.priceRange[0] || result.price > filters.priceRange[1]) return false;
    
    // Filter by rating
    if (filters.rating > 0 && result.rating < filters.rating) return false;
    
    // Filter by destination (simple contains check)
    if (filters.destination && !result.name.toLowerCase().includes(filters.destination.toLowerCase()) && 
        !result.country.toLowerCase().includes(filters.destination.toLowerCase())) return false;
    
    return true;
  });

  const handleSearch = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Form */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <SearchForm onSearch={handleSearch} initialFilters={filters} compact />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
          </div>

          {/* Filters Sidebar */}
          <div className={`lg:block lg:w-80 ${showFilters ? 'block' : 'hidden'}`}>
            <FilterComponent filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Results */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-gray-400" />
                <span className="text-lg font-medium text-gray-900">
                  {filteredResults.length} results found
                  {filters.destination && ` for "${filters.destination}"`}
                </span>
              </div>
            </div>

            {filteredResults.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600">Try adjusting your filters or search criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredResults.map((destination) => (
                  <TravelCard key={destination.id} destination={destination} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;