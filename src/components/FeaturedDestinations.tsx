import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Destination } from '../types';
import TravelCard from './TravelCard';

const FeaturedDestinations: React.FC = () => {
  const featuredDestinations: Destination[] = [
    {
      id: '1',
      name: 'Santorini',
      country: 'Greece',
      image: 'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 1200,
      rating: 4.8,
      reviews: 2341,
      type: 'tour'
    },
    {
      id: '2',
      name: 'Bali',
      country: 'Indonesia',
      image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 800,
      rating: 4.7,
      reviews: 1892,
      type: 'hotel'
    },
    {
      id: '3',
      name: 'Tokyo',
      country: 'Japan',
      image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 1500,
      rating: 4.9,
      reviews: 3245,
      type: 'tour'
    },
    {
      id: '4',
      name: 'Maldives',
      country: 'Maldives',
      image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 2200,
      rating: 4.9,
      reviews: 1567,
      type: 'hotel'
    },
    {
      id: '5',
      name: 'Paris',
      country: 'France',
      image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 1100,
      rating: 4.6,
      reviews: 4321,
      type: 'flight'
    },
    {
      id: '6',
      name: 'Dubai',
      country: 'UAE',
      image: 'https://images.pexels.com/photos/162031/dubai-tower-arab-khalifa-162031.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: 1800,
      rating: 4.8,
      reviews: 2876,
      type: 'hotel'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Featured Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our hand-picked selection of amazing destinations around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((destination) => (
            <TravelCard key={destination.id} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;