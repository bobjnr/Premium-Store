'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCartIcon, 
  MagnifyingGlassIcon, 
  UserIcon, 
  Bars3Icon, 
  XMarkIcon, 
  HeartIcon,
  ChevronDownIcon,
  BellIcon,
  TagIcon,
  SparklesIcon,
  TruckIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';
import { useShoppingContext } from '@/context/ShoppingContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { getCartCount, getFavoritesCount } = useShoppingContext();
  const cartCount = getCartCount();
  const wishlistCount = getFavoritesCount();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { 
      name: 'Home', 
      href: '/',
    },
    { 
      name: 'Shop', 
      href: '/shop',
      dropdown: [
        { name: 'New Arrivals', href: '/shop/new', badge: '🔥', badgeText: 'Hot' },
        { name: 'Best Sellers', href: '/shop/bestsellers', badge: '⭐' },
        { name: 'Sale Items', href: '/shop/sale', badge: '🏷️', badgeText: '50% Off' },
        { name: 'Gift Cards', href: '/shop/giftcards', badge: '🎁' },
        { name: 'Brands', href: '/shop/brands', badge: '✨' },
      ]
    },
    { 
      name: 'Categories', 
      href: '/categories',
      dropdown: [
        { name: 'Electronics', href: '/categories/electronics', badge: '📱' },
        { name: 'Fashion', href: '/categories/fashion', badge: '👕' },
        { name: 'Home & Garden', href: '/categories/home', badge: '🏠' },
        { name: 'Sports & Fitness', href: '/categories/sports', badge: '⚽' },
        { name: 'Books & Media', href: '/categories/books', badge: '📚' },
        { name: 'Beauty & Health', href: '/categories/beauty', badge: '💄' },
      ]
    },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const quickLinks = [
    { name: 'Track Order', href: '/track', icon: TruckIcon },
    { name: 'Help Center', href: '/help', icon: PhoneIcon },
    { name: 'Daily Deals', href: '/deals', icon: TagIcon },
  ];

  const notifications = [
    { id: 1, text: 'Your order #1234 has been shipped!', time: '2 min ago', type: 'success' },
    { id: 2, text: 'Flash sale: 50% off electronics!', time: '1 hour ago', type: 'promotion' },
    { id: 3, text: 'New items added to your wishlist category', time: '3 hours ago', type: 'info' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Handle search logic here
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  return (
    <>
      {/* Secondary Top Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className="flex items-center space-x-6">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <link.icon className="h-4 w-4" />
                  <span className="hidden md:inline">{link.name}</span>
                </Link>
              ))}
            </div>
            <div className="flex items-center space-x-4 text-gray-600">
              <span>📞 Call us: +1 (555) 123-4567</span>
              <span className="hidden md:inline">💬 Live Chat Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`bg-white/95 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-lg' : 'shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <motion.div 
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
            >
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <SparklesIcon className="h-5 w-5 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  PremiumStore
                </span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center space-x-1 px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors relative group"
                  >
                    <span>{item.name}</span>
                    {item.dropdown && (
                      <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`} />
                    )}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                  </Link>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {item.dropdown && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-1 w-64 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                      >
                        {item.dropdown.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.name}
                            href={dropdownItem.href}
                            className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors group"
                          >
                            <div className="flex items-center space-x-3">
                              <span className="text-lg">{dropdownItem.badge}</span>
                              <span className="font-medium">{dropdownItem.name}</span>
                            </div>
                            {dropdownItem.badgeText && (
                              <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                {dropdownItem.badgeText}
                              </span>
                            )}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands, categories..."
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-300 text-sm text-gray-900 placeholder-gray-500"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSearch}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <MagnifyingGlassIcon className="h-5 w-5" />
                </motion.button>
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center space-x-2">
              {/* Mobile Search Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowSearch(!showSearch)}
                className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <MagnifyingGlassIcon className="h-6 w-6" />
              </motion.button>

              {/* Notifications - Hidden on mobile */}
              <div className="hidden sm:block relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 text-gray-700 hover:text-blue-600 transition-colors relative"
                >
                  <BellIcon className="h-6 w-6" />
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-4 w-4 flex items-center justify-center text-xs font-bold"
                  >
                    3
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                    >
                      <div className="px-4 py-2 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                      </div>
                      {notifications.map((notification) => (
                        <div key={notification.id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                          <p className="text-sm text-gray-800 mb-1">{notification.text}</p>
                          <p className="text-xs text-gray-500">{notification.time}</p>
                        </div>
                      ))}
                      <div className="px-4 py-2 border-t border-gray-100">
                        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                          View all notifications
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist - Hidden on mobile */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hidden sm:block p-2 text-gray-700 hover:text-red-500 transition-colors relative"
              >
                <HeartIcon className="h-6 w-6" />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-4 w-4 flex items-center justify-center text-xs font-bold"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </motion.button>

              {/* User Account - Hidden on mobile */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hidden sm:block p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <UserIcon className="h-6 w-6" />
              </motion.button>

              {/* Shopping Cart */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-gray-700 hover:text-blue-600 transition-colors relative"
              >
                <ShoppingCartIcon className="h-6 w-6" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile menu button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-gray-200 px-4 py-3 bg-gray-50"
            >
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.dropdown && (
                    <div className="ml-4 mt-2 space-y-1">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          href={dropdownItem.href}
                          className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          <div className="flex items-center space-x-2">
                            <span>{dropdownItem.badge}</span>
                            <span>{dropdownItem.name}</span>
                          </div>
                          {dropdownItem.badgeText && (
                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                              {dropdownItem.badgeText}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mobile Quick Actions */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="grid grid-cols-4 gap-3 mb-4">
                  <button className="flex flex-col items-center p-3 text-center bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <HeartIcon className="h-6 w-6 text-red-500 mb-1" />
                    <span className="text-xs text-gray-600">Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-4 w-4 flex items-center justify-center text-xs font-bold">
                        {wishlistCount}
                      </span>
                    )}
                  </button>
                  <button className="flex flex-col items-center p-3 text-center bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <UserIcon className="h-6 w-6 text-blue-600 mb-1" />
                    <span className="text-xs text-gray-600">Account</span>
                  </button>
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="flex flex-col items-center p-3 text-center bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors relative"
                  >
                    <BellIcon className="h-6 w-6 text-blue-600 mb-1" />
                    <span className="text-xs text-gray-600">Alerts</span>
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-4 w-4 flex items-center justify-center text-xs font-bold">
                      3
                    </span>
                  </button>
                  <Link
                    href="/cart"
                    className="flex flex-col items-center p-3 text-center bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors relative"
                    onClick={() => setIsOpen(false)}
                  >
                    <ShoppingCartIcon className="h-6 w-6 text-blue-600 mb-1" />
                    <span className="text-xs text-gray-600">Cart</span>
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full h-4 w-4 flex items-center justify-center text-xs font-bold">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </div>
                
                {/* Quick Links */}
                <div className="grid grid-cols-3 gap-3">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="flex flex-col items-center p-3 text-center bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <link.icon className="h-6 w-6 text-blue-600 mb-1" />
                      <span className="text-xs text-gray-600">{link.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close dropdowns */}
      {(activeDropdown || showNotifications) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setActiveDropdown(null);
            setShowNotifications(false);
          }}
        />
      )}
    </>
  );
};

export default Navbar;