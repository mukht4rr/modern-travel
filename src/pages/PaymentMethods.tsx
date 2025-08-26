import React from 'react';
import { CreditCard, Shield, Clock, CheckCircle, Smartphone, Banknote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const PaymentMethods: React.FC = () => {
  const { t } = useLanguage();

  const paymentMethods = [
    {
      icon: CreditCard,
      name: 'Credit & Debit Cards',
      description: 'Visa, Mastercard, American Express, and Discover',
      features: ['Instant confirmation', 'Secure encryption', 'Worldwide acceptance'],
      image: 'https://images.pexels.com/photos/164501/pexels-photo-164501.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Smartphone,
      name: 'Digital Wallets',
      description: 'PayPal, Apple Pay, Google Pay, and Samsung Pay',
      features: ['Quick checkout', 'Biometric security', 'No card details needed'],
      image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Banknote,
      name: 'Bank Transfer',
      description: 'Direct bank transfers and wire payments',
      features: ['Lower fees', 'High security', 'Large amount support'],
      image: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: CreditCard,
      name: 'Buy Now, Pay Later',
      description: 'Klarna, Afterpay, and installment plans',
      features: ['Flexible payments', 'No interest options', 'Budget-friendly'],
      image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const securityFeatures = [
    {
      icon: Shield,
      title: 'SSL Encryption',
      description: 'All transactions are protected with 256-bit SSL encryption'
    },
    {
      icon: CheckCircle,
      title: 'PCI Compliance',
      description: 'We meet the highest standards for payment card security'
    },
    {
      icon: Clock,
      title: '24/7 Monitoring',
      description: 'Continuous fraud detection and prevention systems'
    }
  ];

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('payment.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('payment.subtitle')}
          </p>
        </div>

        {/* Payment Methods */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Accepted Payment Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {paymentMethods.map((method, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <img
                    src={method.image}
                    alt={method.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <method.icon className="h-16 w-16 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{method.name}</h3>
                  <p className="text-gray-600 mb-4">{method.description}</p>
                  <ul className="space-y-2">
                    {method.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Your Security is Our Priority</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm text-center hover:shadow-md transition-shadow">
                <feature.icon className="h-12 w-12 text-sky-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Supported Currencies */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Supported Currencies</h2>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {currencies.map((currency, index) => (
                <div key={index} className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="text-2xl font-bold text-sky-600 mb-2">{currency.symbol}</div>
                  <div className="text-sm font-medium text-gray-900">{currency.code}</div>
                  <div className="text-xs text-gray-600">{currency.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Payment Process */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">How Payment Works</h2>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-sky-600">1</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Select Your Trip</h3>
                <p className="text-gray-600 text-sm">Choose your destination and travel dates</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-sky-600">2</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Review & Confirm</h3>
                <p className="text-gray-600 text-sm">Check your booking details and pricing</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-sky-600">3</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Payment</h3>
                <p className="text-gray-600 text-sm">Pay safely with your preferred method</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-sky-600">4</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Confirmation</h3>
                <p className="text-gray-600 text-sm">Receive your booking confirmation immediately</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Payment FAQ</h2>
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Is my payment information secure?</h3>
                <p className="text-gray-600">Yes, we use industry-standard SSL encryption and are PCI DSS compliant. Your payment information is never stored on our servers.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">When will I be charged?</h3>
                <p className="text-gray-600">Payment is processed immediately upon booking confirmation. For some bookings, a deposit may be required with the balance due later.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I get a refund?</h3>
                <p className="text-gray-600">Refund policies vary by booking type and provider. Please review the cancellation policy before booking. Most bookings offer free cancellation within 24 hours.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Are there any hidden fees?</h3>
                <p className="text-gray-600">No, we believe in transparent pricing. All fees and taxes are clearly displayed before you complete your booking.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-sky-500 to-cyan-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book Your Next Adventure?</h2>
          <p className="text-xl mb-6 opacity-90">
            Choose from our secure payment options and start your journey today
          </p>
          <button className="bg-white text-sky-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Booking Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;