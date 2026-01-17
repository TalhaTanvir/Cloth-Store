import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="container-custom py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <div className="inline-block">
              <span className="text-accent font-medium text-sm md:text-base tracking-wider uppercase">
                New Collection 2026
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-gray-900 leading-tight">
              Discover Your
              <span className="block text-accent mt-2">Unique Style</span>
            </h1>
            
            <p className="text-gray-600 text-lg md:text-xl max-w-xl">
              Explore our curated collection of timeless fashion pieces that blend elegance with modern design. Quality craftsmanship meets contemporary style.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/shop" className="btn-primary inline-flex items-center justify-center group">
                Shop Now
                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/new-arrivals" className="btn-secondary inline-flex items-center justify-center">
                View Collection
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-gray-900">200+</p>
                <p className="text-sm text-gray-600">Products</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-gray-900">50+</p>
                <p className="text-sm text-gray-600">Brands</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-gray-900">10K+</p>
                <p className="text-sm text-gray-600">Customers</p>
              </div>
            </div>
          </div>

          {/* Right Content - Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Large Image */}
              <div className="col-span-2 h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                  alt="Fashion model"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Small Images */}
              <div className="h-48 md:h-56 lg:h-64 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
                  alt="Fashion accessories"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="h-48 md:h-56 lg:h-64 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"
                  alt="Fashion collection"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-6 hidden lg:block">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">%</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Up to 50%</p>
                  <p className="text-sm text-gray-600">Off Sale Items</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default Hero;
