import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Sparkles, Tag } from 'lucide-react';

const Banner = () => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const discountOffers = useMemo(() => [
    {
      id: 1,
      category: t('banner.womensFashion'),
      discount: "30%",
      description: t('banner.dressesTopsAccessories'),
      bgGradient: "from-pink-500 to-rose-500",
      icon: "👗",
      route: "/women"
    },
    {
      id: 2,
      category: t('banner.mensCollection'),
      discount: "25%",
      description: t('banner.shirtsJeansSneakers'),
      bgGradient: "from-blue-500 to-indigo-600",
      icon: "👔",
      route: "/men"
    },
    {
      id: 3,
      category: t('banner.kidsWear'), 
      discount: "20%",
      description: t('banner.cuteOutfitsShoes'),
      bgGradient: "from-yellow-400 to-orange-500",
      icon: "👶",
      route: "/kids"
    },
    {
      id: 4,
      category: t('banner.footwear'),
      discount: "28%",
      description: t('banner.sneakersBootsSandals'),
      bgGradient: "from-purple-500 to-violet-600",
      icon: "👟",
      route: "/footwear"
    },
    {
      id: 5,
      category: t('banner.accessories'),
      discount: "22%",
      description: t('banner.bagsWatchesJewelry'),
      bgGradient: "from-emerald-500 to-teal-600",
      icon: "👜",
      route: "/accessories"
    },
    {
      id: 6,
      category: t('banner.summerCollection'),
      discount: "35%",
      description: t('banner.beachWearLightFabrics'),
      bgGradient: "from-cyan-400 to-blue-500",
      icon: "☀️",
      route: "/summer"
    }
  ], [t]);

  // Auto-slide functionality
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % discountOffers.length);
      }, 4000); // Change slide every 4 seconds

      return () => clearInterval(interval);
    }
  }, [isHovered, discountOffers.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + discountOffers.length) % discountOffers.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % discountOffers.length);
  };

  const currentOffer = discountOffers[currentSlide];

  return (
    <div className="w-full bg-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className="relative overflow-hidden rounded-xl shadow-lg h-20 sm:h-24"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main Banner Content */}
          <div className={`absolute inset-0 bg-gradient-to-r ${currentOffer.bgGradient} transition-all duration-700 ease-in-out`}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-2 left-4 text-white text-6xl animate-pulse">
                <Sparkles size={24} />
              </div>
              <div className="absolute bottom-2 right-8 text-white text-4xl animate-bounce">
                <Tag size={20} />
              </div>
              <div className="absolute top-1/2 left-1/4 text-white text-2xl animate-ping">
                ✨
              </div>
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center justify-between px-6 sm:px-8">
              {/* Left Content */}
              <div className="flex items-center space-x-4 sm:space-x-6">
                <div className="text-4xl sm:text-5xl animate-bounce">
                  {currentOffer.icon}
                </div>
                <div className="text-white">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="text-lg sm:text-xl font-bold">{currentOffer.category}</h3>
                    <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs font-medium">
                      {t('banner.hot')}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base opacity-90">{currentOffer.description}</p>
                </div>
              </div>

              {/* Center - Discount */}
              <div className="text-center text-white">
                <div className="text-3xl sm:text-4xl font-black mb-1">
                  {currentOffer.discount}
                </div>
                <div className="text-xs sm:text-sm font-medium opacity-90">
                  {t('banner.off')}
                </div>
              </div>

              {/* Right Content */}
              <div className="hidden sm:flex flex-col items-end space-y-2">
                {currentOffer.route ? (
                  <Link
                    to={currentOffer.route}
                    className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    {t('banner.shopNow')}
                  </Link>
                ) : (
                  <button className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg transform hover:scale-105">
                    {t('banner.shopNow')}
                  </button>
                )}
                <p className="text-xs text-white opacity-75">{t('banner.limitedTimeOnly')}</p>
              </div>

              {/* Mobile CTA */}
              <div className="sm:hidden">
                {currentOffer.route ? (
                  <Link
                    to={currentOffer.route}
                    className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-gray-100 transition-colors shadow-md"
                  >
                    {t('banner.shop')}
                  </Link>
                ) : (
                  <button className="bg-white text-gray-800 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-gray-100 transition-colors shadow-md">
                    {t('banner.shop')}
                  </button>
                )}
              </div>
            </div>

            {/* Navigation Arrows - Show on Hover */}
            <div className={`absolute inset-y-0 left-0 flex items-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <button
                onClick={goToPrevious}
                className="ml-2 p-1.5 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white transition-all hover:scale-110"
                aria-label="Previous offer"
              >
                <ChevronLeft size={16} />
              </button>
            </div>
            
            <div className={`absolute inset-y-0 right-0 flex items-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <button
                onClick={goToNext}
                className="mr-2 p-1.5 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white transition-all hover:scale-110"
                aria-label="Next offer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {discountOffers.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-white bg-opacity-20">
            <div 
              className="h-full bg-white transition-all duration-300 ease-linear"
              style={{ 
                width: `${((currentSlide + 1) / discountOffers.length) * 100}%` 
              }}
            />
          </div>
        </div>

        {/* Quick Category Pills - Below Banner */}
        <div className="flex flex-wrap justify-center gap-2 mt-3">
          {discountOffers.slice(0, 4).map((offer, index) => {
            const pillContent = (
              <span className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}>
                {offer.icon} {offer.discount} off {offer.category.split(' ')[0]}
              </span>
            );

            if (offer.route) {
              return (
                <Link
                  key={offer.id}
                  to={offer.route}
                  onClick={() => goToSlide(index)}
                >
                  {pillContent}
                </Link>
              );
            }

            return (
              <button
                key={offer.id}
                onClick={() => goToSlide(index)}
              >
                {pillContent}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Banner;