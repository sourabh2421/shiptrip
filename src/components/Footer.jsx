import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Shield, 
  Heart, 
  Award, 
  ChevronRight, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  const trustFeatures = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: t('footer.easyExchange'),
      description: t('footer.hassleFreeReturns')
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: t('footer.handpicked'),
      description: t('footer.curatedCollection')
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: t('footer.assuredQuality'),
      description: t('footer.premiumQuality')
    }
  ];

  const footerLinks = {
    shiptrip: [
      t('footer.aboutShipTrip'),
      t('footer.termsConditions'),
      t('footer.privacy'),
      t('footer.feesPayments'),
      t('footer.returnsRefunds'),
      t('footer.promotionsTerms')
    ],
    help: [
      t('footer.trackOrder'),
      t('footer.faq'),
      t('footer.returns'),
      t('footer.cancellations'),
      t('footer.payments'),
      t('footer.customerCare')
    ],
    shopBy: [
      t('navbar.women'),
      t('navbar.men'),
      t('footer.shopTrending'),
      t('footer.newArrivals'),
      t('footer.bestSellers'),
      t('footer.saleItems')
    ]
  };

  const paymentMethods = [
    { name: t('footer.netBanking'), logo: "🏦" },
    { name: "Visa", logo: "💳" },
    { name: "Mastercard", logo: "💳" },
    { name: t('footer.cashOnDelivery'), logo: "💰" },
    { name: "UPI", logo: "📱" }
  ];

  const securityFeatures = [
    { name: t('footer.sslSecure'), logo: "🔒" },
    { name: t('footer.encryption'), logo: "🛡️" }
  ];

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      
 
      {/* Trust Features */}
      <div className="bg-white dark:bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustFeatures.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full mb-4 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors">
                  <div className="text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-black mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-gray-800 dark:bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* ShipTrip Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">ShopHub</h3>
              <ul className="space-y-3">
                {footerLinks.shiptrip.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors text-sm block py-1"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">{t('footer.help')}</h3>
              <ul className="space-y-3">
                {footerLinks.help.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors text-sm block py-1"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Shop By Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">{t('footer.shopBy')}</h3>
              <ul className="space-y-3">
                {footerLinks.shopBy.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors text-sm block py-1"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">{t('footer.connectWithUs')}</h3>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-300 text-sm">
                  <Mail size={16} className="mr-3" />
                  <span>support@shiptrip.com</span>
                </div>
                <div className="flex items-center text-gray-300 text-sm">
                  <Phone size={16} className="mr-3" />
                  <span>1-800-SHIPTRIP</span>
                </div>
                <div className="flex items-center text-gray-300 text-sm">
                  <MapPin size={16} className="mr-3" />
                  <span>New Delhi, India</span>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex space-x-4">
                {[
                  { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
                  { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
                  { icon: <Instagram size={20} />, href: "#", label: "Instagram" },
                  { icon: <Youtube size={20} />, href: "#", label: "YouTube" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment & Security Section */}
      <div className="bg-gray-900 dark:bg-black py-8 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            
            {/* Payment Methods */}
            <div className="text-center lg:text-left">
              <h4 className="text-white text-sm font-semibold mb-3">{t('footer.paymentMethods')}</h4>
              <div className="flex flex-wrap justify-center lg:justify-start items-center space-x-4">
                {paymentMethods.map((method, index) => (
                  <div
                    key={index}
                    className="bg-white bg-opacity-10 px-3 py-2 rounded-md flex items-center space-x-2 mb-2"
                  >
                    <span className="text-lg">{method.logo}</span>
                    <span className="text-xs text-black-300">{method.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Features */}
            <div className="text-center lg:text-right">
              <h4 className="text-white text-sm font-semibold mb-3">{t('footer.secureSystems')}</h4>
              <div className="flex flex-wrap justify-center lg:justify-end items-center space-x-4">
                {securityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-green-600 bg-opacity-20 px-4 py-2 rounded-md flex items-center space-x-2 mb-2"
                  >
                    <span className="text-lg">{feature.logo}</span>
                    <span className="text-xs text-black-300 font-medium">{feature.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-black py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
            <p className="text-gray-400 text-xs mb-2 sm:mb-0">
              {t('footer.copyright')}
            </p>
            <div className="flex space-x-4 text-xs">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t('footer.privacyPolicy')}
              </a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t('footer.termsOfService')}
              </a>
              <span className="text-gray-600">•</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t('footer.cookiePolicy')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;