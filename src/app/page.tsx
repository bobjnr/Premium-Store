'use client';

import PromotionalBanner from '@/components/PromotionalBanner';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';

const featuredProducts = [
  {
    id: '1',
    name: 'Classic Leather Jacket',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=300&fit=crop',
    rating: 4.5,
    reviews: 120,
    category: 'Apparel',
    inStock: true,
  },
  {
    id: '2',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=300&fit=crop',
    rating: 4.8,
    reviews: 350,
    category: 'Electronics',
    inStock: true,
  },
  {
    id: '3',
    name: 'Minimalist Wrist Watch',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=300&fit=crop',
    rating: 4.3,
    reviews: 85,
    category: 'Accessories',
    inStock: true,
  },
  {
    id: '4',
    name: 'Premium Running Shoes',
    price: 129.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=300&fit=crop',
    rating: 4.7,
    reviews: 210,
    category: 'Footwear',
    inStock: true,
  },
];

const newArrivals = [
    {
        id: '5',
        name: 'Smart Home Hub',
        price: 129.00,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop',
        rating: 4.6,
        reviews: 77,
        category: 'Electronics',
        inStock: true,
    },
    {
        id: '6',
        name: 'Ergonomic Office Chair',
        price: 250.00,
        originalPrice: 300.00,
        image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&h=300&fit=crop',
        rating: 4.8,
        reviews: 150,
        category: 'Furniture',
        inStock: true,
    },
    {
        id: '7',
        name: 'Organic Green Tea Set',
        price: 45.00,
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
        rating: 4.9,
        reviews: 200,
        category: 'Groceries',
        inStock: true,
    },
    {
        id: '8',
        name: 'Vintage Record Player',
        price: 180.00,
        originalPrice: 220.00,
        image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=500&h=300&fit=crop',
        rating: 4.7,
        reviews: 130,
        category: 'Electronics',
        inStock: true,
    },
];


const Home = () => {
  return (

    <div className="bg-white dark:bg-gray-900">
      <PromotionalBanner />
      <Navbar />
      <main>
        <Hero />
        <ProductGrid title="Featured Products" products={featuredProducts} />
        <ProductGrid title="New Arrivals" products={newArrivals} />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
