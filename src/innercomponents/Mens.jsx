import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import imgMen from '../assets/men.jpg';
import imgTshirt from '../assets/tshirt.jpg';
import imgShirt from '../assets/shirt.jpg';
import imgJeans from '../assets/jeans.jpg';
import imgTrousers from '../assets/trousers.jpg';
import imgCargos from '../assets/cargo.jpg';
import imgShorts from '../assets/short.jpg';
import imgTops from '../assets/tops.jpg';

const Mens = () => {
  const [visibleCount, setVisibleCount] = useState(8);

  const allMenProducts = [
    { id: 1, name: 'Men\'s T-Shirts', image: imgTshirt, price: '$29.99', category: 'Tops' },
    { id: 2, name: 'Men\'s Casual Shirts', image: imgShirt, price: '$49.99', category: 'Shirts' },
    { id: 3, name: 'Men\'s Jeans', image: imgJeans, price: '$79.99', category: 'Bottoms' },
    { id: 4, name: 'Men\'s Trousers', image: imgTrousers, price: '$69.99', category: 'Bottoms' },
    { id: 5, name: 'Men\'s Cargos', image: imgCargos, price: '$89.99', category: 'Bottoms' },
    { id: 6, name: 'Men\'s Shorts', image: imgShorts, price: '$39.99', category: 'Bottoms' },
    { id: 7, name: 'Men\'s Polo Shirts', image: imgTops, price: '$44.99', category: 'Tops' },
    { id: 8, name: 'Men\'s Formal Shirts', image: imgShirt, price: '$59.99', category: 'Shirts' },
    { id: 9, name: 'Men\'s Denim Jeans', image: imgJeans, price: '$84.99', category: 'Bottoms' },
    { id: 10, name: 'Men\'s Chinos', image: imgTrousers, price: '$74.99', category: 'Bottoms' },
    { id: 11, name: 'Men\'s Athletic Shorts', image: imgShorts, price: '$34.99', category: 'Bottoms' },
    { id: 12, name: 'Men\'s Hoodies', image: imgTops, price: '$64.99', category: 'Tops' },    
    { id: 13, name: 'Men\'s Sweatshirts', image: imgTshirt, price: '$54.99', category: 'Tops' },
    { id: 14, name: 'Men\'s Tank Tops', image: imgTops, price: '$24.99', category: 'Tops' },
    { id: 15, name: 'Men\'s Dress Shirts', image: imgShirt, price: '$69.99', category: 'Shirts' },
    { id: 16, name: 'Men\'s Slim Fit Jeans', image: imgJeans, price: '$89.99', category: 'Bottoms' },
    { id: 17, name: 'Men\'s Track Pants', image: imgTrousers, price: '$49.99', category: 'Bottoms' },
    { id: 18, name: 'Men\'s Board Shorts', image: imgShorts, price: '$44.99', category: 'Bottoms' },
    { id: 19, name: 'Men\'s Linen Shirts', image: imgShirt, price: '$64.99', category: 'Shirts' },
    { id: 20, name: 'Men\'s Oversized T-Shirts', image: imgTshirt, price: '$34.99', category: 'Tops' },
    { id: 21, name: 'Men\'s Graphic Hoodies', image: imgTops, price: '$69.99', category: 'Tops' },
    { id: 22, name: 'Men\'s Straight Fit Jeans', image: imgJeans, price: '$82.99', category: 'Bottoms' },
    { id: 23, name: 'Men\'s Jogger Pants', image: imgTrousers, price: '$59.99', category: 'Bottoms' },
    { id: 24, name: 'Men\'s Utility Cargos', image: imgCargos, price: '$94.99', category: 'Bottoms' },
    { id: 25, name: 'Men\'s Swim Shorts', image: imgShorts, price: '$29.99', category: 'Bottoms' },
    { id: 26, name: 'Men\'s Henley T-Shirts', image: imgTshirt, price: '$39.99', category: 'Tops' },
    { id: 27, name: 'Men\'s Bomber Jackets', image: imgMen, price: '$119.99', category: 'Outerwear' },
    { id: 28, name: 'Men\'s Lightweight Jackets', image: imgMen, price: '$109.99', category: 'Outerwear' },
    // Extra options
    { id: 29, name: 'Men\'s Classic Suits', image: imgMen, price: '$199.99', category: 'Formal' },
    { id: 30, name: 'Men\'s Blazers', image: imgMen, price: '$149.99', category: 'Formal' },
    { id: 31, name: 'Men\'s Cardigans', image: imgTops, price: '$69.99', category: 'Knitwear' },
    { id: 32, name: 'Men\'s Puffer Jackets', image: imgMen, price: '$159.99', category: 'Outerwear' },
    { id: 33, name: 'Men\'s Training Shorts', image: imgShorts, price: '$39.99', category: 'Activewear' },
    { id: 34, name: 'Men\'s Performance T-Shirts', image: imgTshirt, price: '$44.99', category: 'Activewear' },
    { id: 35, name: 'Men\'s Slim Chinos', image: imgTrousers, price: '$79.99', category: 'Bottoms' },
    { id: 36, name: 'Men\'s Relaxed Fit Jeans', image: imgJeans, price: '$89.99', category: 'Bottoms' },
    { id: 37, name: 'Men\'s Linen Trousers', image: imgTrousers, price: '$84.99', category: 'Bottoms' },
    { id: 38, name: 'Men\'s Resort Shirts', image: imgShirt, price: '$59.99', category: 'Shirts' },
    { id: 39, name: 'Men\'s Graphic T-Shirts', image: imgTshirt, price: '$34.99', category: 'Tops' },
    { id: 40, name: 'Men\'s Overshirts', image: imgShirt, price: '$89.99', category: 'Outerwear' },
  ];

  // Show products gradually and reveal more when "Show More" is clicked
  const displayedProducts = allMenProducts.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 8, allMenProducts.length));
  };

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Men's Wear Collection
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Explore our wide range of men's fashion essentials
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded">
                  {product.category}
                </div>
              </div>
              
              {/* Product Info */}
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

        {/* Show More Button */}
        <div className="mt-8 text-center">
          {visibleCount < allMenProducts.length ? (
            <>
              <button
                onClick={handleShowMore}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span>Show More</span>
                <ChevronDown size={20} className="animate-bounce" />
              </button>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Showing {displayedProducts.length} of {allMenProducts.length} products
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You&apos;ve seen all {allMenProducts.length} men&apos;s products.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Mens;

