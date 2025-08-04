'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, FireIcon, TruckIcon, GiftIcon, SparklesIcon } from '@heroicons/react/24/outline';

const PromotionalBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const promotionalMessages = [
    {
      icon: FireIcon,
      text: "🔥 FLASH SALE: Up to 70% OFF Selected Items - Limited Time Only!",
      bgGradient: "from-red-500 to-orange-500",
      urgent: true
    },
    {
      icon: TruckIcon,
      text: "🚚 FREE SHIPPING on orders over $50 - No Code Needed!",
      bgGradient: "from-blue-500 to-purple-500",
      urgent: false
    },
    {
      icon: GiftIcon,
      text: "🎁 Welcome Offer: Use code WELCOME15 for 15% OFF your first order!",
      bgGradient: "from-green-500 to-teal-500",
      urgent: false
    },
    {
      icon: SparklesIcon,
      text: "✨ New Arrivals: Discover the latest premium collection - Shop Now!",
      bgGradient: "from-purple-500 to-pink-500",
      urgent: false
    }
  ];

  // Auto-rotate messages every 4 seconds
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => 
        (prev + 1) % promotionalMessages.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible, promotionalMessages.length]);

  const currentMessage = promotionalMessages[currentMessageIndex];

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={`relative overflow-hidden bg-gradient-to-r ${currentMessage.bgGradient} text-white`}
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%']
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent"
            style={{
              backgroundSize: '200% 200%'
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10 flex items-center justify-center py-3 px-4">
          <div className="flex items-center space-x-2 max-w-7xl mx-auto">
            {/* Animated icon */}
            <motion.div
              animate={{
                scale: currentMessage.urgent ? [1, 1.1, 1] : 1,
                rotate: currentMessage.urgent ? [0, 5, -5, 0] : 0
              }}
              transition={{
                duration: currentMessage.urgent ? 0.5 : 0,
                repeat: currentMessage.urgent ? Infinity : 0,
                repeatDelay: 2
              }}
            >
              <currentMessage.icon className="h-5 w-5 text-white" />
            </motion.div>

            {/* Scrolling text container */}
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMessageIndex}
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 100, 
                    damping: 20,
                    duration: 0.6
                  }}
                  className="text-center"
                >
                  {/* Main message */}
                  <motion.p
                    className={`text-sm md:text-base font-semibold text-center px-2 ${
                      currentMessage.urgent ? 'animate-pulse' : ''
                    }`}
                  >
                    {currentMessage.text}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Message indicators */}
            <div className="hidden md:flex items-center space-x-1">
              {promotionalMessages.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentMessageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentMessageIndex 
                      ? 'bg-white scale-125' 
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>

          {/* Close button */}
          <motion.button
            onClick={() => setIsVisible(false)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Close promotional banner"
          >
            <XMarkIcon className="h-4 w-4 text-white" />
          </motion.button>
        </div>

        {/* Pulsing edge glow for urgent messages */}
        {currentMessage.urgent && (
          <motion.div
            animate={{
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 border-2 border-white/30 pointer-events-none"
          />
        )}

        {/* Countdown timer for flash sales */}
        {currentMessage.urgent && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <motion.div
              className="h-full bg-white/60"
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 4, ease: "linear" }}
              key={currentMessageIndex}
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default PromotionalBanner;
