import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flame, Sparkles } from 'lucide-react';
import imgWomen from '../assets/women.jpg';
import imgTshirt from '../assets/tshirt.jpg';
import imgTops from '../assets/tops.jpg';
import imgJeans from '../assets/jeans.jpg';
import imgDresses from '../assets/dresses.jpg';
import imgTrousers from '../assets/trousers.jpg';
import imgShirt from '../assets/shirt.jpg';
import imgSkirt from '../assets/skirt.jpg';
import imgNewArrival from '../assets/newarrival.jpg';
import imgMen from '../assets/men.jpg';
import imgCargos from '../assets/cargo.jpg';
import imgShorts from '../assets/short.jpg';

const OptionCard = () => {
  const { t } = useTranslation();
  const [selectedCard, setSelectedCard] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = 'https://placehold.co/300x300?text=Image+not+found';
  };

  const categoryData = [
    { id: 1, title: 'Women', image: imgWomen, isHot: false },
    { id: 2, title: 'T-Shirts', image: imgTshirt, isHot: false },
    { id: 3, title: 'Tops', image: imgTops, isHot: false },
    { id: 4, title: 'Jeans & Jeggings', image: imgJeans, isHot: false },
    { id: 5, title: 'Dresses', image: imgDresses, isHot: false },
    { id: 6, title: 'Trousers & Pants', image: imgTrousers, isHot: false },
    { id: 7, title: 'Shirts', image: imgShirt, isHot: false },
    { id: 8, title: 'Skirts', image: imgSkirt, isHot: false },
    { id: 9, title: 'New Arrival', image: imgNewArrival, isHot: true },
    { id: 10, title: 'Men', image: imgMen, isHot: false },
    { id: 11, title: 'Cargos', image: imgCargos, isHot: false },
    { id: 12, title: 'Shorts', image: imgShorts, isHot: false },
  ];

  const handleCardClick = (cardId) => {
    setSelectedCard(selectedCard === cardId ? null : cardId);
  };

  const handleViewAll = () => {
    setShowAll(!showAll);
  };

  // Show only first 6 items initially (3 rows × 2 columns)
  const displayedCategories = showAll ? categoryData : categoryData.slice(0, 6);

  return (
    <div className="w-full bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-black mb-2">
            {t('optionCard.shopByCategory')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            {t('optionCard.discoverStyle')}
          </p>
        </div>

        {/* Category Grid - 2 columns, 3 rows initially */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {displayedCategories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCardClick(category.id)}
              className={`relative group cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedCard === category.id
                  ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-gray-50 dark:ring-offset-gray-900'
                  : ''
              }`}
            >
              {/* Card Container */}
              <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                {/* Image Container - Made bigger */}
                <div className="relative w-full h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={handleImageError}
                    loading="lazy"
                  />
                 
                  
                  {/* Hot Badge */}
                  {category.isHot && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center space-x-1 animate-pulse">
                      <Flame size={10} />
                      <span>{t('banner.hot')}</span>
                    </div>
                  )}
                  
                  {/* Selection Indicator */}
                  {selectedCard === category.id && (
                    <div className="absolute inset-0 bg-blue-500 bg-opacity-20 flex items-center justify-center">
                      <div className="bg-blue-500 text-white rounded-full p-2 animate-bounce">
                        <Sparkles size={16} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Category Title - Made bigger */}
                <div className="p-4 sm:p-5 lg:p-6 text-center">
                  <h3
                    className={`font-semibold text-base sm:text-lg lg:text-xl transition-colors duration-300 ${
                      selectedCard === category.id
                        ? 'text-blue-600'
                        : 'text-gray-900 group-hover:text-blue-600'
                    }`}
                  >
                    {category.title}
                  </h3>
                  {/* Hover Effect Text */}
                  <p className="text-sm text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                    {t('optionCard.clickToExplore')}
                  </p>
                </div>
              </div>

              {/* Selected Card Glow Effect */}
              {selectedCard === category.id && (
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur-sm opacity-30 -z-10 animate-pulse" />
              )}
            </div>
          ))}
        </div>

        {/* Selected Category Info */}
        {selectedCard && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
              <Sparkles size={16} />
              <span className="text-sm font-medium">
                {t('optionCard.selected')}: {categoryData.find(cat => cat.id === selectedCard)?.title}
              </span>
            </div>
          </div>
        )}

        {/* Bottom CTA Section */}
        <div className="mt-10 text-center">
          {!showAll && (
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {t('optionCard.cantFind')}
            </p>
          )}
          <button 
            onClick={handleViewAll}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-base hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            {showAll ? t('optionCard.showLess') : t('optionCard.viewAllCategories')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OptionCard;