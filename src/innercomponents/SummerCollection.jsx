import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import imgMen from '../assets/men.jpg';
import imgTshirt from '../assets/tshirt.jpg';
import imgShirt from '../assets/shirt.jpg';
import imgJeans from '../assets/jeans.jpg';
import imgTrousers from '../assets/trousers.jpg';
import imgShorts from '../assets/short.jpg';
import imgTops from '../assets/tops.jpg';
import imgDresses from '../assets/dresses.jpg';

const SummerCollection = () => {
  const [visibleCount, setVisibleCount] = useState(8);

  const allSummerProducts = [
    { id: 1, name: 'Beach Dresses', image: imgDresses, price: '$44.99', category: 'Dresses' },
    { id: 2, name: 'Linen Shirts', image: imgShirt, price: '$39.99', category: 'Tops' },
    { id: 3, name: 'Swim Shorts', image: imgShorts, price: '$29.99', category: 'Swimwear' },
    { id: 4, name: 'Tank Tops', image: imgTops, price: '$24.99', category: 'Tops' },
    { id: 5, name: 'Sun Hats', image: imgMen, price: '$19.99', category: 'Accessories' },
    { id: 6, name: 'Sundresses', image: imgDresses, price: '$49.99', category: 'Dresses' },
    { id: 7, name: 'Bikinis', image: imgTops, price: '$34.99', category: 'Swimwear' },
    { id: 8, name: 'Shorts', image: imgShorts, price: '$27.99', category: 'Bottoms' },
    { id: 9, name: 'Lightweight T-Shirts', image: imgTshirt, price: '$22.99', category: 'Tops' },
    { id: 10, name: 'Beach Cover-ups', image: imgDresses, price: '$39.99', category: 'Dresses' },
    { id: 11, name: 'Flip Flops', image: imgMen, price: '$14.99', category: 'Footwear' },
    { id: 12, name: 'Linen Pants', image: imgTrousers, price: '$44.99', category: 'Bottoms' },
    { id: 13, name: 'Crop Tops', image: imgTops, price: '$26.99', category: 'Tops' },
    { id: 14, name: 'Maxi Dresses', image: imgDresses, price: '$54.99', category: 'Dresses' },
    { id: 15, name: 'Board Shorts', image: imgShorts, price: '$32.99', category: 'Swimwear' },
    { id: 16, name: 'Sleeveless Tops', image: imgTshirt, price: '$24.99', category: 'Tops' },
    { id: 17, name: 'Beach Towels', image: imgMen, price: '$29.99', category: 'Accessories' },
    { id: 18, name: 'Sarongs', image: imgDresses, price: '$19.99', category: 'Dresses' },
    { id: 19, name: 'One-Piece Swimsuits', image: imgTops, price: '$39.99', category: 'Swimwear' },
    { id: 20, name: 'Linen Shorts', image: imgShorts, price: '$34.99', category: 'Bottoms' },
    { id: 21, name: 'Muscle Tanks', image: imgTshirt, price: '$21.99', category: 'Tops' },
    { id: 22, name: 'Beach Bags', image: imgMen, price: '$39.99', category: 'Accessories' },
    { id: 23, name: 'Kaftans', image: imgDresses, price: '$49.99', category: 'Dresses' },
    { id: 24, name: 'Rash Guards', image: imgShirt, price: '$44.99', category: 'Swimwear' },
    { id: 25, name: 'Wide-Brim Hats', image: imgMen, price: '$24.99', category: 'Accessories' },
    { id: 26, name: 'Linen Blazers', image: imgShirt, price: '$64.99', category: 'Tops' },
    { id: 27, name: 'Beach Rompers', image: imgDresses, price: '$42.99', category: 'Dresses' },
    { id: 28, name: 'Swim Trunks', image: imgShorts, price: '$29.99', category: 'Swimwear' },
    { id: 29, name: 'Breathable T-Shirts', image: imgTshirt, price: '$26.99', category: 'Tops' },
    { id: 30, name: 'Beach Skirts', image: imgDresses, price: '$34.99', category: 'Dresses' },
    { id: 31, name: 'Sun Glasses', image: imgMen, price: '$49.99', category: 'Accessories' },
    { id: 32, name: 'Lightweight Jackets', image: imgShirt, price: '$54.99', category: 'Tops' },
    { id: 33, name: 'Beach Pants', image: imgTrousers, price: '$39.99', category: 'Bottoms' },
    { id: 34, name: 'Cover-Up Dresses', image: imgDresses, price: '$44.99', category: 'Dresses' },
    { id: 35, name: 'Quick-Dry Shorts', image: imgShorts, price: '$32.99', category: 'Bottoms' },
    { id: 36, name: 'Beach Shirts', image: imgShirt, price: '$37.99', category: 'Tops' },
    { id: 37, name: 'Swim Cover-Ups', image: imgDresses, price: '$39.99', category: 'Swimwear' },
    { id: 38, name: 'Linen Dresses', image: imgDresses, price: '$52.99', category: 'Dresses' },
    { id: 39, name: 'Beach Accessories Set', image: imgMen, price: '$29.99', category: 'Accessories' },
    { id: 40, name: 'Summer Rompers', image: imgDresses, price: '$47.99', category: 'Dresses' },
  ];

  const displayedProducts = allSummerProducts.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 8, allSummerProducts.length));
  };

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Summer Collection
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Stay cool and stylish with our summer essentials
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1"
            >
              <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-2 left-2 bg-cyan-500 text-white text-xs font-semibold px-2 py-1 rounded">
                  {product.category}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-3">
                  {product.price}
                </p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          {visibleCount < allSummerProducts.length ? (
            <>
              <button
                onClick={handleShowMore}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span>Show More</span>
                <ChevronDown size={20} className="animate-bounce" />
              </button>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Showing {displayedProducts.length} of {allSummerProducts.length} products
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You&apos;ve seen all {allSummerProducts.length} summer collection products.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SummerCollection;

