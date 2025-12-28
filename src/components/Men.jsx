import React from 'react';
import imgMen from '../assets/men.jpg';
import imgTshirt from '../assets/tshirt.jpg';
import imgShirt from '../assets/shirt.jpg';
import imgJeans from '../assets/jeans.jpg';
import imgTrousers from '../assets/trousers.jpg';
import imgCargos from '../assets/cargo.jpg';
import imgShorts from '../assets/short.jpg';
import { HandFist } from 'lucide-react';

const Men = () => {
  const menProducts = [
    { id: 1, name: 'Men\'s T-Shirts', image: imgTshirt, price: '$29.99' },
    { id: 2, name: 'Men\'s Shirts', image: imgShirt, price: '$49.99' },
    { id: 3, name: 'Men\'s Jeans', image: imgJeans, price: '$79.99' },
    { id: 4, name: 'Men\'s Trousers', image: imgTrousers, price: '$69.99' },
    { id: 5, name: 'Men\'s Cargos', image: imgCargos, price: '$89.99' },
    { id: 6, name: 'Men\'s Shorts', image: imgShorts, price: '$39.99' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative w-full h-64 md:h-96 overflow-hidden">
        <img
          src={imgMen}
          alt="Men's Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Men's Collection
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Discover the latest trends in men's fashion
            </p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Shop Men's Fashion
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Browse our curated collection of men's clothing
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative w-full h-64 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                  {product.price}
                </p>
                <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Men;

