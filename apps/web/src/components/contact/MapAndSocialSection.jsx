import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Facebook, Youtube, Instagram, Linkedin } from 'lucide-react';

const MapAndSocialSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Map Section */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-dark-custom mb-6">Find Us</h3>

        <div className="relative w-full pb-[56.25%] rounded-lg overflow-hidden mb-6">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.7446284960984!2d30.925642874216557!3d-17.803695083156274!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a7d84dc7ab91%3A0xdd24b5068d4905a!2s3147%20Rujeko%20St%2C%20Harare!5e0!3m2!1sen!2szw!4v1769774481857!5m2!1sen!2szw"
            className="absolute top-0 left-0 w-full h-full"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <MapPin className="w-5 h-5 text-primary-custom mt-1 flex-shrink-0" />
            <div>
              <p className="font-semibold text-dark-custom">Dzikwa Trust Fund Office</p>
              <p className="text-gray-600 text-sm">
                3147 Rujeko St, Dzivarasekwa 1, Harare, Zimbabwe
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Clock className="w-5 h-5 text-primary-custom mt-1 flex-shrink-0" />
            <div>
              <p className="font-semibold text-dark-custom">Office Hours</p>
              <p className="text-gray-600 text-sm">Monday - Friday: 9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-dark-custom mb-6">Follow Us</h3>
        <p className="text-gray-600 mb-6">
          Stay connected with our latest updates, success stories, and community events.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://www.facebook.com/dzikwatrustfund"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-primary-custom rounded-full flex items-center justify-center cursor-pointer hover:bg-white transition-colors"
          >
            <Facebook className="w-6 h-6 text-white hover:text-black" />
          </a>

          <a
            href="https://www.youtube.com/@dzikwatrust3742"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-primary-custom rounded-full flex items-center justify-center cursor-pointer hover:bg-white transition-colors"
          >
            <Youtube className="w-6 h-6 text-white hover:text-black" />
          </a>

          <a
            href="https://www.instagram.com/dzikwa_trust_fund"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-primary-custom rounded-full flex items-center justify-center cursor-pointer hover:bg-white transition-colors"
          >
            <Instagram className="w-6 h-6 text-white hover:text-black" />
          </a>

          <a
            href="https://www.linkedin.com/company/102135222/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-primary-custom rounded-full flex items-center justify-center cursor-pointer hover:bg-white transition-colors"
          >
            <Linkedin className="w-6 h-6 text-white hover:text-black" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default MapAndSocialSection;