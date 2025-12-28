import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import imgTshirt from '../assets/tshirt.jpg';
import imgShirt from '../assets/shirt.jpg';
import imgJeans from '../assets/jeans.jpg';
import imgTrousers from '../assets/trousers.jpg';
import imgShorts from '../assets/short.jpg';
import imgTops from '../assets/tops.jpg';
import imgDresses from '../assets/dresses.jpg';
import imgSkirt from '../assets/skirt.jpg';

const Kids = () => {
  const [visibleCount, setVisibleCount] = useState(8);

  const allKidsProducts = [
    { id: 1, name: 'Kids T-Shirts', image: imgTshirt, price: '$19.99', category: 'Tops' },
    { id: 2, name: 'Kids Casual Shirts', image: imgShirt, price: '$24.99', category: 'Shirts' },
    { id: 3, name: 'Kids Jeans', image: imgJeans, price: '$29.99', category: 'Bottoms' },
    { id: 4, name: 'Kids Trousers', image: imgTrousers, price: '$27.99', category: 'Bottoms' },
    { id: 5, name: 'Kids Shorts', image: imgShorts, price: '$18.99', category: 'Bottoms' },
    { id: 6, name: 'Kids Dresses', image: imgDresses, price: '$34.99', category: 'Dresses' },
    { id: 7, name: 'Kids Skirts', image: imgSkirt, price: '$22.99', category: 'Bottoms' },
    { id: 8, name: 'Kids Polo Shirts', image: imgTops, price: '$21.99', category: 'Tops' },
    { id: 9, name: 'Kids Denim Jeans', image: imgJeans, price: '$32.99', category: 'Bottoms' },
    { id: 10, name: 'Kids Cargo Pants', image: imgTrousers, price: '$28.99', category: 'Bottoms' },
    { id: 11, name: 'Kids Athletic Shorts', image: imgShorts, price: '$16.99', category: 'Activewear' },
    { id: 12, name: 'Kids Hoodies', image: imgTops, price: '$39.99', category: 'Tops' },
    { id: 13, name: 'Kids Sweatshirts', image: imgTshirt, price: '$29.99', category: 'Tops' },
    { id: 14, name: 'Kids Tank Tops', image: imgTops, price: '$14.99', category: 'Tops' },
    { id: 15, name: 'Kids Formal Shirts', image: imgShirt, price: '$26.99', category: 'Shirts' },
    { id: 16, name: 'Kids Slim Fit Jeans', image: imgJeans, price: '$31.99', category: 'Bottoms' },
    { id: 17, name: 'Kids Track Pants', image: imgTrousers, price: '$23.99', category: 'Activewear' },
    { id: 18, name: 'Kids Swim Shorts', image: imgShorts, price: '$17.99', category: 'Swimwear' },
    { id: 19, name: 'Kids Summer Dresses', image: imgDresses, price: '$29.99', category: 'Dresses' },
    { id: 20, name: 'Kids Graphic T-Shirts', image: imgTshirt, price: '$19.99', category: 'Tops' },
    { id: 21, name: 'Kids Jogger Pants', image: imgTrousers, price: '$25.99', category: 'Bottoms' },
    { id: 22, name: 'Kids Leggings', image: imgTrousers, price: '$20.99', category: 'Bottoms' },
    { id: 23, name: 'Kids Party Dresses', image: imgDresses, price: '$44.99', category: 'Dresses' },
    { id: 24, name: 'Kids Casual Dresses', image: imgDresses, price: '$32.99', category: 'Dresses' },
    { id: 25, name: 'Kids Pajamas', image: imgTops, price: '$22.99', category: 'Sleepwear' },
    { id: 26, name: 'Kids Rompers', image: imgDresses, price: '$26.99', category: 'Dresses' },
    { id: 27, name: 'Kids Jackets', image: imgTops, price: '$49.99', category: 'Outerwear' },
    { id: 28, name: 'Kids Raincoats', image: imgTops, price: '$34.99', category: 'Outerwear' },
    { id: 29, name: 'Kids School Uniforms', image: imgShirt, price: '$29.99', category: 'Formal' },
    { id: 30, name: 'Kids Blazers', image: imgShirt, price: '$54.99', category: 'Formal' },
    { id: 31, name: 'Kids Cardigans', image: imgTops, price: '$36.99', category: 'Knitwear' },
    { id: 32, name: 'Kids Puffer Jackets', image: imgTops, price: '$59.99', category: 'Outerwear' },
    { id: 33, name: 'Kids Training Shorts', image: imgShorts, price: '$19.99', category: 'Activewear' },
    { id: 34, name: 'Kids Performance T-Shirts', image: imgTshirt, price: '$21.99', category: 'Activewear' },
    { id: 35, name: 'Kids Chinos', image: imgTrousers, price: '$28.99', category: 'Bottoms' },
    { id: 36, name: 'Kids Relaxed Fit Jeans', image: imgJeans, price: '$30.99', category: 'Bottoms' },
    { id: 37, name: 'Kids Linen Trousers', image: imgTrousers, price: '$26.99', category: 'Bottoms' },
    { id: 38, name: 'Kids Printed Shirts', image: imgShirt, price: '$24.99', category: 'Shirts' },
    { id: 39, name: 'Kids Overalls', image: imgTrousers, price: '$38.99', category: 'Bottoms' },
    { id: 40, name: 'Kids Tutu Skirts', image: imgSkirt, price: '$27.99', category: 'Bottoms' },
  ];

  // Show products gradually and reveal more when "Show More" is clicked
  const displayedProducts = allKidsProducts.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 8, allKidsProducts.length));
  };

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Kids Wear Collection
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Explore our wide range of kids' fashion essentials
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
                <div className="absolute top-2 left-2 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded">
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
          {visibleCount < allKidsProducts.length ? (
            <>
              <button
                onClick={handleShowMore}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span>Show More</span>
                <ChevronDown size={20} className="animate-bounce" />
              </button>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Showing {displayedProducts.length} of {allKidsProducts.length} products
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You&apos;ve seen all {allKidsProducts.length} kids&apos; products.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Kids;

