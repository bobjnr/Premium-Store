'use client';

import { motion } from 'framer-motion';
import { HeartIcon, ShoppingBagIcon, StarIcon, CheckIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import Image from 'next/image';
import { useShoppingContext } from '@/context/ShoppingContext';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, toggleFavorite, isInFavorites } = useShoppingContext();
  const isLiked = isInFavorites(product.id);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    // Reset the checkmark after 2 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-400 overflow-hidden"
    >
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: 'cover' }}
          className="transition-transform duration-500 group-hover:scale-110"
        />
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
            SAVE {discount}%
          </div>
        )}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-3 right-3 p-2 bg-white/80 rounded-full backdrop-blur-sm shadow-md hover:bg-white transition-colors"
        >
          {isLiked ? (
            <HeartSolidIcon className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-700" />
          )}
        </button>
      </div>
      
      <div className="p-5">
        <p className="text-sm text-gray-500 font-medium mb-1">{product.category}</p>
        <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2 h-14">
          {product.name}
        </h3>
        
        <div className="flex items-center mb-4">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className={`h-5 w-5 ${i < product.rating ? 'text-yellow-400' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-sm text-gray-500 ml-2">({product.reviews} reviews)</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-2xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </p>
            {product.originalPrice && (
              <p className="text-sm text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </p>
            )}
          </div>
          
          <motion.button
            onClick={handleAddToCart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!product.inStock}
            className={`flex items-center justify-center w-12 h-12 text-white rounded-full transition-all duration-300 disabled:bg-gray-400 ${
              isAdded 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-gray-900 hover:bg-blue-600'
            }`}
          >
            <motion.div
              key={isAdded ? 'check' : 'cart'}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
            >
              {isAdded ? (
                <CheckIcon className="h-6 w-6" />
              ) : (
                <ShoppingBagIcon className="h-6 w-6" />
              )}
            </motion.div>
          </motion.button>
        </div>
      </div>
      {!product.inStock && (
          <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center backdrop-blur-sm">
            <p className="text-gray-800 font-bold text-lg">Coming Soon</p>
          </div>
      )}
    </motion.div>
  );
};

export default ProductCard;
