'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const images = [
  'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80', // Luxury fashion boutique with hanging clothes
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80', // Designer clothing on hangers
  'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80'  // High-end fashion store interior
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center md:text-left"
        >
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">Defining Next-Gen</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Luxury & Style
            </span>
          </h1>
          <p className="mt-6 max-w-lg mx-auto md:mx-0 text-lg text-gray-300 sm:max-w-xl">
            Experience a new era of e-commerce. We bring you curated products with a focus on quality, design, and innovation.
          </p>
          <div className="mt-10 flex justify-center md:justify-start gap-4">
            <Link href="/shop">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-blue-600 transition-colors duration-300"
              >
                Explore Collection
              </motion.div>
            </Link>
            <Link href="/new-arrivals">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-transparent border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-gray-900 transition-colors duration-300"
              >
                New Arrivals
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full">
        <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${images[currentImage]})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-gray-900 to-transparent"/>
      </div>
    </div>
  );
};

export default Hero;
