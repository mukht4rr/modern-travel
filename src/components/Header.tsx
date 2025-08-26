import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Plane className="h-8 w-8 text-sky-500" />
            <span className="text-xl font-bold text-gray-900">TravelBook</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-sky-600 border-b-2 border-sky-600' 
                  : 'text-gray-700 hover:text-sky-600'
              }`}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/search"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/search') 
                  ? 'text-sky-600 border-b-2 border-sky-600' 
                  : 'text-gray-700 hover:text-sky-600'
              }`}
            >
              {t('nav.search')}
            </Link>
            <Link
              to="/gallery"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/gallery') 
                  ? 'text-sky-600 border-b-2 border-sky-600' 
                  : 'text-gray-700 hover:text-sky-600'
              }`}
            >
              {t('nav.gallery')}
            </Link>
            <Link
              to="/recommendations"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/recommendations') 
                  ? 'text-sky-600 border-b-2 border-sky-600' 
                  : 'text-gray-700 hover:text-sky-600'
              }`}
            >
              {t('nav.recommendations')}
            </Link>
            <Link
              to="/about"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/about') 
                  ? 'text-sky-600 border-b-2 border-sky-600' 
                  : 'text-gray-700 hover:text-sky-600'
              }`}
            >
              {t('nav.about')}
            </Link>
            <Link
              to="/contact"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/contact') 
                  ? 'text-sky-600 border-b-2 border-sky-600' 
                  : 'text-gray-700 hover:text-sky-600'
              }`}
            >
              {t('nav.contact')}
            </Link>
            <Link
              to="/payment"
              className={`px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/payment') 
                  ? 'text-sky-600 border-b-2 border-sky-600' 
                  : 'text-gray-700 hover:text-sky-600'
              }`}
            >
              {t('nav.payment')}
            </Link>
          </nav>

          {/* Language Selector */}
          <div className="hidden md:flex items-center">
            <LanguageSelector />
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-sky-600 hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-2">
              <Link
                to="/"
                className={`px-3 py-2 text-base font-medium transition-colors ${
                  isActive('/') 
                    ? 'text-sky-600 bg-sky-50' 
                    : 'text-gray-700 hover:text-sky-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.home')}
              </Link>
              <Link
                to="/search"
                className={`px-3 py-2 text-base font-medium transition-colors ${
                  isActive('/search') 
                    ? 'text-sky-600 bg-sky-50' 
                    : 'text-gray-700 hover:text-sky-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.search')}
              </Link>
              <Link
                to="/gallery"
                className={`px-3 py-2 text-base font-medium transition-colors ${
                  isActive('/gallery') 
                    ? 'text-sky-600 bg-sky-50' 
                    : 'text-gray-700 hover:text-sky-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.gallery')}
              </Link>
              <Link
                to="/recommendations"
                className={`px-3 py-2 text-base font-medium transition-colors ${
                  isActive('/recommendations') 
                    ? 'text-sky-600 bg-sky-50' 
                    : 'text-gray-700 hover:text-sky-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.recommendations')}
              </Link>
              <Link
                to="/about"
                className={`px-3 py-2 text-base font-medium transition-colors ${
                  isActive('/about') 
                    ? 'text-sky-600 bg-sky-50' 
                    : 'text-gray-700 hover:text-sky-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.about')}
              </Link>
              <Link
                to="/contact"
                className={`px-3 py-2 text-base font-medium transition-colors ${
                  isActive('/contact') 
                    ? 'text-sky-600 bg-sky-50' 
                    : 'text-gray-700 hover:text-sky-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.contact')}
              </Link>
              <Link
                to="/payment"
                className={`px-3 py-2 text-base font-medium transition-colors ${
                  isActive('/payment') 
                    ? 'text-sky-600 bg-sky-50' 
                    : 'text-gray-700 hover:text-sky-600 hover:bg-gray-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.payment')}
              </Link>
              <div className="px-3 py-2 border-t border-gray-200 mt-2 pt-4">
                <LanguageSelector />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;