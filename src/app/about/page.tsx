'use client';

import { motion } from 'framer-motion';
import { 
  SparklesIcon, 
  HeartIcon, 
  ShieldCheckIcon, 
  GlobeAltIcon,
  UserGroupIcon,
  TrophyIcon,
  ChartBarIcon,
  StarIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const AboutPage = () => {
  const stats = [
    { label: 'Happy Customers', value: '500K+', icon: UserGroupIcon },
    { label: 'Products Sold', value: '2M+', icon: ChartBarIcon },
    { label: 'Countries Served', value: '50+', icon: GlobeAltIcon },
    { label: 'Years of Excellence', value: '8+', icon: TrophyIcon },
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We curate only the finest products from trusted brands and manufacturers worldwide.',
      icon: ShieldCheckIcon,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Customer Obsession',
      description: 'Every decision we make is centered around creating exceptional customer experiences.',
      icon: HeartIcon,
      color: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Innovation',
      description: 'We constantly evolve our platform to stay ahead of trends and technology.',
      icon: SparklesIcon,
      color: 'from-purple-500 to-indigo-500'
    },
    {
      title: 'Global Impact',
      description: 'Building bridges between cultures and bringing the world closer through commerce.',
      icon: GlobeAltIcon,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const milestones = [
    {
      year: '2016',
      title: 'The Beginning',
      description: 'Founded with a vision to revolutionize online shopping',
      achievement: 'First 1,000 customers'
    },
    {
      year: '2018',
      title: 'Global Expansion',
      description: 'Expanded to serve customers across 20 countries',
      achievement: '100K+ products catalog'
    },
    {
      year: '2020',
      title: 'Digital Innovation',
      description: 'Launched AI-powered recommendation system',
      achievement: '1M+ registered users'
    },
    {
      year: '2022',
      title: 'Sustainability Focus',
      description: 'Introduced eco-friendly packaging and carbon-neutral shipping',
      achievement: 'Carbon neutral operations'
    },
    {
      year: '2024',
      title: 'Premium Excellence',
      description: 'Achieved industry-leading customer satisfaction ratings',
      achievement: '500K+ happy customers'
    }
  ];

  const teamValues = [
    'Integrity in every interaction',
    'Excellence as our standard',
    'Innovation in everything we do',
    'Sustainability for future generations',
    'Diversity and inclusion at our core',
    'Customer success above all'
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-8"
            >
              <SparklesIcon className="h-8 w-8 text-white" />
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                About PremiumStore
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Redefining premium shopping experiences through innovation, quality, and 
              unwavering commitment to customer satisfaction since 2016.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Our Mission
              </span>
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
                To democratize access to premium products while creating meaningful connections 
                between brands and customers through innovative technology and exceptional service.
              </p>
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <p className="text-lg text-gray-600 leading-relaxed">
                  We believe that everyone deserves access to quality products that enhance their lives. 
                  Our platform bridges the gap between premium brands and discerning customers, 
                  creating a marketplace where excellence meets accessibility, and where every purchase 
                  contributes to a more connected and sustainable world.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Our Values
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide every decision we make and every relationship we build.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r ${value.color} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Our Journey
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to industry leadership - a timeline of innovation and growth.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  {/* Content */}
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-center mb-4">
                        <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold rounded-full">
                          {milestone.year}
                        </span>
                        <ArrowTrendingUpIcon className="h-5 w-5 text-green-500 ml-3" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">{milestone.description}</p>
                      <div className="flex items-center text-green-600 font-semibold">
                        <CheckCircleIcon className="h-5 w-5 mr-2" />
                        {milestone.achievement}
                      </div>
                    </div>
                  </div>
                  
                  {/* Spacer for the other side */}
                  <div className="hidden lg:block w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Values Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              What Drives Us
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              The core beliefs that unite our team and inspire everything we do.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamValues.map((value, index) => (
              <motion.div
                key={value}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex items-center">
                  <StarIcon className="h-6 w-6 text-yellow-300 mr-3 flex-shrink-0" />
                  <span className="text-white font-medium">{value}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Experience Premium?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join millions of satisfied customers who trust PremiumStore for their premium shopping needs.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-full hover:shadow-lg transition-all duration-300"
            >
              Start Shopping
              <SparklesIcon className="h-6 w-6 ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
    <Footer />
    </>
  );
};

export default AboutPage;
