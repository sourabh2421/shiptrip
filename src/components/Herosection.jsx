import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Star, ShoppingBag, Zap, Heart, Sparkles } from 'lucide-react';
import heroImg1 from '../assets/heroimag1clothes.jpg';
import heroImg2 from '../assets/heroimageclothes2.jpg';
import heroImg3 from '../assets/heroimageclothes3.jpg';

const Herosection = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const handleHeroImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = 'https://placehold.co/800x600?text=Image+not+found';
  };

  const heroImages = [heroImg1, heroImg2, heroImg3];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const FloatingIcon = ({ icon: Icon, className, delay = 0 }) => (
    <div 
      className={`absolute opacity-20 animate-bounce ${className}`}
      style={{ animationDelay: `${delay}s`, animationDuration: '3s' }}
    >
      <Icon size={24} className="text-white" />
    </div>
  );

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-32 left-20 w-40 h-40 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full opacity-15 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-gradient-to-r from-orange-500 to-red-500 rounded-full opacity-25 animate-bounce"></div>
      </div>

      {/* Floating Icons */}
      <FloatingIcon icon={Star} className="top-16 left-1/4" delay={0} />
      <FloatingIcon icon={Heart} className="top-32 right-1/3" delay={1} />
      <FloatingIcon icon={Sparkles} className="bottom-1/3 left-16" delay={2} />
      <FloatingIcon icon={ShoppingBag} className="bottom-20 right-1/4" delay={0.5} />
      <FloatingIcon icon={Zap} className="top-1/2 right-12" delay={1.5} />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* Left Content */}
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
            
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6 border border-white/20">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
              {t('hero.newCollection2024')}
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {t('hero.discover')}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 animate-pulse">
                {t('hero.amazing')}
              </span>
              {t('hero.products')}
            </h1>

            {/* Subheading */}
            <p className="text-xl text-gray-200 mb-8 max-w-lg leading-relaxed">
              {t('hero.subheading')}
            </p>

            {/* Stats */}
            <div className="flex space-x-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">10k+</div>
                <div className="text-sm text-gray-300">{t('hero.happyCustomers')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-sm text-gray-300">{t('hero.productsCount')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">4.9</div>
                <div className="text-sm text-gray-300">{t('hero.rating')}</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center">
                {t('hero.shopNow')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                {t('hero.viewCollection')}
              </button>
            </div>

          </div>

          {/* Right Content - Product Showcase */}
          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
            
            <div className="relative">
              {/* Main Product Image */}
              <div className="relative w-full h-96 sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <img
                  src={heroImages[currentImageIndex]}
                  alt="Featured Product"
                  className="w-full h-full object-cover"
                  onError={handleHeroImgError}
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* Product Info Overlay */}
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="bg-black/30 backdrop-blur-sm rounded-lg p-4">
                    <h3 className="text-xl font-bold mb-1">{t('hero.premiumCollection')}</h3>
                    <p className="text-sm opacity-90">{t('hero.startingFrom')} $99</p>
                  </div>
                </div>

                {/* Floating Discount Badge */}
                <div className="absolute top-6 right-6 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                  50% OFF
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-xl transform hover:scale-110 transition-all duration-300">
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-gray-800">5.0</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-xl p-4 shadow-xl transform hover:scale-110 transition-all duration-300">
                <div className="text-center">
                  <div className="text-lg font-bold">{t('hero.free')}</div>
                  <div className="text-xs">{t('hero.shipping')}</div>
                </div>
              </div>

              {/* Image Dots Indicator */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'bg-white shadow-lg'
                        : 'bg-white/40 hover:bg-white/60'
                    }`}
                  />)
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1200 120" className="w-full h-auto">
          <path 
            d="M0,40 Q300,120 600,40 T1200,40 V120 H0 V40 Z" 
            fill="rgba(255,255,255,0.1)"
            className="animate-pulse"
          />
        </svg>
      </div>
    </section>
  );
};

export default Herosection;