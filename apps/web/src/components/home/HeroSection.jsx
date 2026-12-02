import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const slides = [
  {
    image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/primary%20kids1.jpg",
    alt: "Happy children learning in a bright classroom",
    title: "Empowering Children Through Education",
    description: "Providing quality education & support to vulnerable children in Zimbabwe since 2002."
  },
  {
    image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/refosec1.jpg",
    alt: "Community members tending to a lush community garden",
    title: "Reforestation & Food Security",
    description: "Planting trees, securing futures. Over 100,000 trees planted to combat climate change."
  },
  {
    image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/IMG_5963.jpg",
    alt: "Youth performing traditional dance",
    title: "Performing Arts & Culture",
    description: "Nurturing talent and promoting holistic development through performing arts and sports."
  },
  {
    image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/building.jpg",
    alt: "Community members tending to a lush community garden",
    title: "Building Sustainable Futures",
    description: "Our programs create self-sufficient communities with skills for a prosperous future."
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const nextSlide = React.useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 9000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="absolute inset-0 z-0"
        >
          <img
            className="w-full h-full object-cover"
            alt={slides[currentSlide].alt}
            src={slides[currentSlide].image}
            loading="eager"
            />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/20"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight drop-shadow-xl text-white">
              {slides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-lg text-white">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link to="/donate">
            <Button size="lg" className="bg-primary-custom hover:bg-primary-hover text-white px-8 py-4 text-lg font-bold donation-pulse rounded-[10px] shadow-2xl">
              Donate Now
              <Heart className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link to="/programs">
            <Button size="lg" variant="outline" className="border-2 border-primary-custom text-primary-custom bg-white hover:bg-light-custom hover:text-primary-custom px-8 py-4 text-lg font-bold rounded-[10px]">
              Explore Programs
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 rounded-full hover:bg-white/40 transition-all duration-300 backdrop-blur-sm shadow-lg hidden md:block"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-7 h-7 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 rounded-full hover:bg-white/40 transition-all duration-300 backdrop-blur-sm shadow-lg hidden md:block"
        aria-label="Next slide"
      >
        <ChevronRight className="w-7 h-7 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 shadow-md ${index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;