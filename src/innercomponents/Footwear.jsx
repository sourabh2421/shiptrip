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

const Footwear = () => {
  const [visibleCount, setVisibleCount] = useState(8);

  const allFootwearProducts = [
    { id: 1, name: 'Running Sneakers', image: imgMen, price: '$79.99', category: 'Sneakers' },
    { id: 2, name: 'Casual Sneakers', image: imgTshirt, price: '$64.99', category: 'Sneakers' },
    { id: 3, name: 'Athletic Boots', image: imgShirt, price: '$99.99', category: 'Boots' },
    { id: 4, name: 'Leather Boots', image: imgJeans, price: '$129.99', category: 'Boots' },
    { id: 5, name: 'Sandals', image: imgTrousers, price: '$39.99', category: 'Sandals' },
    { id: 6, name: 'Flip Flops', image: imgShorts, price: '$19.99', category: 'Sandals' },
    { id: 7, name: 'High-Top Sneakers', image: imgTops, price: '$89.99', category: 'Sneakers' },
    { id: 8, name: 'Formal Dress Shoes', image: imgDresses, price: '$119.99', category: 'Formal' },
    { id: 9, name: 'Canvas Sneakers', image: imgMen, price: '$54.99', category: 'Sneakers' },
    { id: 10, name: 'Hiking Boots', image: imgTshirt, price: '$149.99', category: 'Boots' },
    { id: 11, name: 'Slip-On Sneakers', image: imgShirt, price: '$59.99', category: 'Sneakers' },
    { id: 12, name: 'Ankle Boots', image: imgJeans, price: '$94.99', category: 'Boots' },
    { id: 13, name: 'Espadrilles', image: imgTrousers, price: '$44.99', category: 'Casual' },
    { id: 14, name: 'Loafers', image: imgShorts, price: '$84.99', category: 'Formal' },
    { id: 15, name: 'Oxford Shoes', image: imgTops, price: '$134.99', category: 'Formal' },
    { id: 16, name: 'Platform Sneakers', image: imgDresses, price: '$74.99', category: 'Sneakers' },
    { id: 17, name: 'Work Boots', image: imgMen, price: '$109.99', category: 'Boots' },
    { id: 18, name: 'Beach Sandals', image: imgTshirt, price: '$29.99', category: 'Sandals' },
    { id: 19, name: 'Basketball Shoes', image: imgShirt, price: '$124.99', category: 'Sneakers' },
    { id: 20, name: 'Chelsea Boots', image: imgJeans, price: '$104.99', category: 'Boots' },
    { id: 21, name: 'Moccasins', image: imgTrousers, price: '$69.99', category: 'Casual' },
    { id: 22, name: 'Derby Shoes', image: imgShorts, price: '$114.99', category: 'Formal' },
    { id: 23, name: 'Skate Shoes', image: imgTops, price: '$64.99', category: 'Sneakers' },
    { id: 24, name: 'Wedge Sandals', image: imgDresses, price: '$49.99', category: 'Sandals' },
    { id: 25, name: 'Trail Running Shoes', image: imgMen, price: '$119.99', category: 'Sneakers' },
    { id: 26, name: 'Combat Boots', image: imgTshirt, price: '$139.99', category: 'Boots' },
    { id: 27, name: 'Minimalist Sneakers', image: imgShirt, price: '$79.99', category: 'Sneakers' },
    { id: 28, name: 'Boat Shoes', image: imgJeans, price: '$74.99', category: 'Casual' },
    { id: 29, name: 'Wingtip Shoes', image: imgTrousers, price: '$144.99', category: 'Formal' },
    { id: 30, name: 'Running Sandals', image: imgShorts, price: '$54.99', category: 'Sandals' },
    { id: 31, name: 'Chukka Boots', image: imgTops, price: '$99.99', category: 'Boots' },
    { id: 32, name: 'Retro Sneakers', image: imgDresses, price: '$89.99', category: 'Sneakers' },
    { id: 33, name: 'Slippers', image: imgMen, price: '$24.99', category: 'Casual' },
    { id: 34, name: 'Dress Sandals', image: imgTshirt, price: '$59.99', category: 'Sandals' },
    { id: 35, name: 'Tennis Shoes', image: imgShirt, price: '$69.99', category: 'Sneakers' },
    { id: 36, name: 'Desert Boots', image: imgJeans, price: '$94.99', category: 'Boots' },
    { id: 37, name: 'Monk Strap Shoes', image: imgTrousers, price: '$129.99', category: 'Formal' },
    { id: 38, name: 'Waterproof Boots', image: imgShorts, price: '$159.99', category: 'Boots' },
    { id: 39, name: 'Fashion Sneakers', image: imgTops, price: '$84.99', category: 'Sneakers' },
    { id: 40, name: 'Casual Sandals', image: imgDresses, price: '$34.99', category: 'Sandals' },
  ];

  const displayedProducts = allFootwearProducts.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 8, allFootwearProducts.length));
  };

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Footwear Collection
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Step into style with our premium footwear collection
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
                <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs font-semibold px-2 py-1 rounded">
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
          {visibleCount < allFootwearProducts.length ? (
            <>
              <button
                onClick={handleShowMore}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span>Show More</span>
                <ChevronDown size={20} className="animate-bounce" />
              </button>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Showing {displayedProducts.length} of {allFootwearProducts.length} products
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You&apos;ve seen all {allFootwearProducts.length} footwear products.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Footwear;

