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

const Accessories = () => {
  const [visibleCount, setVisibleCount] = useState(8);

  const allAccessoriesProducts = [
    { id: 1, name: 'Leather Handbags', image: imgMen, price: '$89.99', category: 'Bags' },
    { id: 2, name: 'Backpacks', image: imgTshirt, price: '$64.99', category: 'Bags' },
    { id: 3, name: 'Wrist Watches', image: imgShirt, price: '$149.99', category: 'Watches' },
    { id: 4, name: 'Necklaces', image: imgJeans, price: '$79.99', category: 'Jewelry' },
    { id: 5, name: 'Sunglasses', image: imgTrousers, price: '$49.99', category: 'Eyewear' },
    { id: 6, name: 'Belts', image: imgShorts, price: '$34.99', category: 'Belts' },
    { id: 7, name: 'Wallets', image: imgTops, price: '$39.99', category: 'Bags' },
    { id: 8, name: 'Earrings', image: imgDresses, price: '$29.99', category: 'Jewelry' },
    { id: 9, name: 'Tote Bags', image: imgMen, price: '$54.99', category: 'Bags' },
    { id: 10, name: 'Smart Watches', image: imgTshirt, price: '$199.99', category: 'Watches' },
    { id: 11, name: 'Bracelets', image: imgShirt, price: '$44.99', category: 'Jewelry' },
    { id: 12, name: 'Hats & Caps', image: imgJeans, price: '$24.99', category: 'Headwear' },
    { id: 13, name: 'Scarves', image: imgTrousers, price: '$19.99', category: 'Accessories' },
    { id: 14, name: 'Gloves', image: imgShorts, price: '$29.99', category: 'Accessories' },
    { id: 15, name: 'Rings', image: imgTops, price: '$59.99', category: 'Jewelry' },
    { id: 16, name: 'Crossbody Bags', image: imgDresses, price: '$69.99', category: 'Bags' },
    { id: 17, name: 'Pocket Watches', image: imgMen, price: '$124.99', category: 'Watches' },
    { id: 18, name: 'Anklets', image: imgTshirt, price: '$24.99', category: 'Jewelry' },
    { id: 19, name: 'Beanie Hats', image: imgShirt, price: '$18.99', category: 'Headwear' },
    { id: 20, name: 'Clutches', image: imgJeans, price: '$44.99', category: 'Bags' },
    { id: 21, name: 'Sports Watches', image: imgTrousers, price: '$89.99', category: 'Watches' },
    { id: 22, name: 'Pendants', image: imgShorts, price: '$69.99', category: 'Jewelry' },
    { id: 23, name: 'Reading Glasses', image: imgTops, price: '$39.99', category: 'Eyewear' },
    { id: 24, name: 'Messenger Bags', image: imgDresses, price: '$74.99', category: 'Bags' },
    { id: 25, name: 'Chains', image: imgMen, price: '$54.99', category: 'Jewelry' },
    { id: 26, name: 'Baseball Caps', image: imgTshirt, price: '$22.99', category: 'Headwear' },
    { id: 27, name: 'Shawls', image: imgShirt, price: '$34.99', category: 'Accessories' },
    { id: 28, name: 'Fitness Trackers', image: imgJeans, price: '$79.99', category: 'Watches' },
    { id: 29, name: 'Brooches', image: imgTrousers, price: '$39.99', category: 'Jewelry' },
    { id: 30, name: 'Duffel Bags', image: imgShorts, price: '$84.99', category: 'Bags' },
    { id: 31, name: 'Cufflinks', image: imgTops, price: '$49.99', category: 'Accessories' },
    { id: 32, name: 'Ties', image: imgDresses, price: '$29.99', category: 'Accessories' },
    { id: 33, name: 'Bow Ties', image: imgMen, price: '$24.99', category: 'Accessories' },
    { id: 34, name: 'Pocket Squares', image: imgTshirt, price: '$14.99', category: 'Accessories' },
    { id: 35, name: 'Suspenders', image: imgShirt, price: '$34.99', category: 'Accessories' },
    { id: 36, name: 'Hair Accessories', image: imgJeans, price: '$19.99', category: 'Accessories' },
    { id: 37, name: 'Keychains', image: imgTrousers, price: '$12.99', category: 'Accessories' },
    { id: 38, name: 'Phone Cases', image: imgShorts, price: '$24.99', category: 'Accessories' },
    { id: 39, name: 'Laptop Bags', image: imgTops, price: '$94.99', category: 'Bags' },
    { id: 40, name: 'Travel Bags', image: imgDresses, price: '$109.99', category: 'Bags' },
  ];

  const displayedProducts = allAccessoriesProducts.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 8, allAccessoriesProducts.length));
  };

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Accessories Collection
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Complete your look with our stylish accessories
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
                <div className="absolute top-2 left-2 bg-emerald-600 text-white text-xs font-semibold px-2 py-1 rounded">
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
          {visibleCount < allAccessoriesProducts.length ? (
            <>
              <button
                onClick={handleShowMore}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span>Show More</span>
                <ChevronDown size={20} className="animate-bounce" />
              </button>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Showing {displayedProducts.length} of {allAccessoriesProducts.length} products
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You&apos;ve seen all {allAccessoriesProducts.length} accessories products.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Accessories;

