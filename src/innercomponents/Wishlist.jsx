import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, ShoppingCart, X, Trash2 } from 'lucide-react';
import imgTshirt from '../assets/tshirt.jpg';
import imgShirt from '../assets/shirt.jpg';
import imgJeans from '../assets/jeans.jpg';
import imgDresses from '../assets/dresses.jpg';

const Wishlist = () => {
  const { t } = useTranslation();

  const wishlistItems = [
    {
      id: 1,
      name: 'Premium Cotton T-Shirt',
      image: imgTshirt,
      price: 29.99,
      originalPrice: 39.99,
      inStock: true
    },
    {
      id: 2,
      name: 'Classic White Shirt',
      image: imgShirt,
      price: 49.99,
      originalPrice: null,
      inStock: true
    },
    {
      id: 3,
      name: 'Slim Fit Jeans',
      image: imgJeans,
      price: 79.99,
      originalPrice: 99.99,
      inStock: false
    },
    {
      id: 4,
      name: 'Elegant Summer Dress',
      image: imgDresses,
      price: 59.99,
      originalPrice: 79.99,
      inStock: true
    },
  ];

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Heart className="text-red-500" size={32} />
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              {t('navbar.wishlist')}
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Your saved items ({wishlistItems.length})
          </p>
        </div>

        {/* Wishlist Items */}
        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Image Container */}
                <div className="relative w-full h-64 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Remove Button */}
                  <button className="absolute top-3 right-3 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-colors">
                    <Trash2 size={18} />
                  </button>

                  {/* Out of Stock Overlay */}
                  {!item.inStock && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {item.name}
                  </h3>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      ${item.price.toFixed(2)}
                    </span>
                    {item.originalPrice && (
                      <>
                        <span className="text-gray-400 line-through">
                          ${item.originalPrice.toFixed(2)}
                        </span>
                        <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-semibold px-2 py-1 rounded">
                          SALE
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      disabled={!item.inStock}
                      className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-colors ${
                        item.inStock
                          ? 'bg-blue-600 hover:bg-blue-700 text-white'
                          : 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingCart size={18} />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-12 text-center">
            <Heart className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
              Your wishlist is empty
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              Start adding items you love!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;

