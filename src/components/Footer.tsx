'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  ChevronUpIcon,
  CheckCircleIcon,
  CreditCardIcon,
  TruckIcon,
  ShieldCheckIcon,
  GiftIcon
} from '@heroicons/react/24/outline';

const Footer = () => {
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (email) {
      setEmailSubscribed(true);
      setEmail('');
      setTimeout(() => setEmailSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: '📘', color: 'hover:text-blue-400' },
    { name: 'Instagram', href: '#', icon: '📷', color: 'hover:text-pink-400' },
    { name: 'Twitter', href: '#', icon: '🐦', color: 'hover:text-sky-400' },
    { name: 'TikTok', href: '#', icon: '🎵', color: 'hover:text-red-400' },
    { name: 'YouTube', href: '#', icon: '📺', color: 'hover:text-red-500' },
  ];

  const footerSections = [
    {
      title: 'Shop',
      links: [
        { name: 'New Arrivals', href: '/new', badge: 'Hot' },
        { name: 'Best Sellers', href: '/bestsellers' },
        { name: 'Sale Items', href: '/sale', badge: '50% Off' },
        { name: 'Gift Cards', href: '/giftcards' },
        { name: 'Collections', href: '/collections' },
      ],
    },
    {
      title: 'Customer Care',
      links: [
        { name: 'Contact Us', href: '/contact' },
        { name: 'Size Guide', href: '/size-guide' },
        { name: 'Shipping Info', href: '/shipping' },
        { name: 'Returns & Exchanges', href: '/returns' },
        { name: 'Track Your Order', href: '/track' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About PremiumStore', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
        { name: 'Sustainability', href: '/sustainability' },
        { name: 'Affiliate Program', href: '/affiliate' },
      ],
    },
  ];

  const features = [
    { icon: TruckIcon, title: 'Free Shipping', desc: 'On orders over $75' },
    { icon: ShieldCheckIcon, title: 'Secure Payment', desc: '100% protected' },
    { icon: GiftIcon, title: 'Easy Returns', desc: '30-day guarantee' },
    { icon: CreditCardIcon, title: 'Best Prices', desc: 'Price match promise' },
  ];

  const paymentMethods = ['💳', '💰', '🏦', '📱', '💎'];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #3b82f6 0%, transparent 50%), 
                           radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)`
        }} />
      </div>

      {/* Features Section */}
      <div className="relative border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 p-4 rounded-lg bg-gray-800/30 backdrop-blur-sm border border-gray-700/30"
              >
                <feature.icon className="h-8 w-8 text-blue-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm">{feature.title}</h4>
                  <p className="text-gray-400 text-xs">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-bold mb-3">
                  <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    PremiumStore
                  </span>
                </h2>
                <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                  Where quality meets style. Discover curated collections from top brands and emerging designers, all in one premium destination.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-300 text-sm">
                  <MapPinIcon className="h-4 w-4 text-blue-400" />
                  <span>123 Fashion Ave, New York, NY 10001</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300 text-sm">
                  <PhoneIcon className="h-4 w-4 text-green-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300 text-sm">
                  <EnvelopeIcon className="h-4 w-4 text-purple-400" />
                  <span>hello@premiumstore.com</span>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold mb-3 text-white">Follow Us</h4>
                <div className="flex space-x-2">
                  {socialLinks.map((link) => (
                    <motion.a 
                      key={link.name} 
                      href={link.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center text-lg border border-gray-700/50 ${link.color} transition-all duration-300 hover:border-current hover:shadow-lg hover:shadow-current/20`}
                    >
                      <span>{link.icon}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            {footerSections.map((section, sectionIndex) => (
              <motion.div 
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                <h3 className="text-lg font-semibold mb-4 text-white">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name} className="relative">
                      <a 
                        href={link.href} 
                        className="text-gray-300 hover:text-white transition-colors text-sm group flex items-center justify-between"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-200">
                          {link.name}
                        </span>
                        {link.badge && (
                          <span className="bg-gradient-to-r from-red-500 to-pink-500 text-xs px-2 py-0.5 rounded-full text-white font-medium">
                            {link.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-lg font-semibold mb-2 text-white">Stay in Style</h3>
                <p className="text-gray-300 text-sm">
                  Get the latest trends, exclusive offers, and style tips delivered to your inbox.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-gray-800/50 backdrop-blur-sm text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700/50 transition-all duration-300"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubscribe}
                  disabled={emailSubscribed}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300 font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <AnimatePresence mode="wait">
                    {emailSubscribed ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center space-x-2"
                      >
                        <CheckCircleIcon className="h-5 w-5" />
                        <span>Subscribed!</span>
                      </motion.div>
                    ) : (
                      <motion.span
                        key="subscribe"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        Subscribe
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              <p className="text-xs text-gray-400">
                By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-700/50">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} PremiumStore. All rights reserved.
              </p>
              <div className="flex space-x-4 text-sm">
                <a href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy</a>
                <a href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms</a>
                <a href="/cookies" className="text-gray-400 hover:text-white transition-colors">Cookies</a>
                <a href="/accessibility" className="text-gray-400 hover:text-white transition-colors">Accessibility</a>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm">We accept:</span>
              <div className="flex space-x-2">
                {paymentMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    className="w-8 h-8 bg-gray-800/50 rounded border border-gray-700/50 flex items-center justify-center text-sm"
                  >
                    {method}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
      >
        <ChevronUpIcon className="h-6 w-6" />
      </motion.button>
    </footer>
  );
};

export default Footer;
