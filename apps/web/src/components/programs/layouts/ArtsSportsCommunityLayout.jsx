import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Users, Heart, PlayCircle, Award, ArrowLeft } from 'lucide-react';
import CountUpModule from 'react-countup';
// react-countup is a CommonJS package: in the production build its default export can arrive
// wrapped in an object, which crashed this page (React error #130). Unwrap it safely.
const CountUp = CountUpModule?.default ?? CountUpModule;
import BackButton from '@/components/ui/BackButton';

const ArtsSportsCommunityLayout = ({ program }) => {
  const { toast } = useToast();
  const [lightbox, setLightbox] = useState({ isOpen: false, content: null });

  const openLightbox = (content) => setLightbox({ isOpen: true, content });
  const closeLightbox = () => setLightbox({ isOpen: false, content: null });

  const handlePlayVideo = (src) => {
    openLightbox({ type: 'video', src });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <>
      <Helmet>
        <title>{`${program.title} - Dzikwa Trust`}</title>
        <meta name="description" content={program.description} />
      </Helmet>

      <motion.div
        className="bg-secondary"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.section
          className="relative bg-gradient-to-br from-accent to-primary-hover text-white py-20 md:py-32 overflow-hidden"
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div variants={itemVariants}>
              <BackButton label="Back to Programs" className="text-white hover:text-white/80 hover:bg-white/10 mb-4" />
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">{program.title}</motion.h1>
            <motion.p variants={itemVariants} className="text-xl md:text-2xl max-w-3xl">{program.description}</motion.p>
          </div>
        </motion.section>

        <motion.section className="py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-bold text-dark-custom mb-6">Fostering Talent & Teamwork</h2>
              <p className="text-lg text-dark-custom/80 leading-relaxed">{program.details}</p>
            </motion.div>
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <img src={program.gallery[0].src} alt={program.gallery[0].alt} className="rounded-2xl shadow-lg w-full h-auto object-cover" />
              <img src={program.gallery[1].src} alt={program.gallery[1].alt} className="rounded-2xl shadow-lg w-full h-auto object-cover mt-12" />
            </motion.div>
          </div>
        </motion.section>

        <motion.section className="bg-white py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-dark-custom mb-12 text-center">Key Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <motion.div variants={itemVariants} className="bg-secondary p-8 rounded-2xl">
                <Users className="w-12 h-12 mx-auto text-accent mb-4" />
                <h3 className="text-4xl font-bold text-dark-custom">
                  <CountUp end={program.stats.beneficiaries} duration={3} enableScrollSpy />
                </h3>
                <p className="text-dark-custom/80 text-lg">Participants</p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-secondary p-8 rounded-2xl">
                <Award className="w-12 h-12 mx-auto text-accent mb-4" />
                <h3 className="text-4xl font-bold text-dark-custom">
                  <CountUp end={50} duration={3} enableScrollSpy />+
                </h3>
                <p className="text-dark-custom/80 text-lg">Events Annually</p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-secondary p-8 rounded-2xl">
                <Heart className="w-12 h-12 mx-auto text-accent mb-4" />
                <h3 className="text-4xl font-bold text-dark-custom">
                  <CountUp end={100} duration={3} enableScrollSpy />%
                </h3>
                <p className="text-dark-custom/80 text-lg">Passion</p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section className="py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-dark-custom mb-12 text-center">Celebrating Creativity & Sport</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {program.gallery.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative rounded-2xl shadow-lg overflow-hidden group cursor-pointer h-96"
                  onClick={() => item.type === 'video' ? handlePlayVideo(item.src) : openLightbox(item)}
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  variants={itemVariants}
                >
                  <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                    <p className="text-white font-bold text-xl">{item.alt}</p>
                  </div>
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <PlayCircle className="w-20 h-20 text-white/80" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section className="bg-primary-hover py-20 text-white" variants={itemVariants}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Support the Arts & Sports</h2>
            <p className="text-xl text-light-custom/80 max-w-2xl mx-auto mb-8">Your donation helps us provide equipment, coaching, and a stage for our community's talents.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donate">
                <Button size="lg" className="bg-white text-primary-hover hover:bg-secondary px-8 py-4 text-lg rounded-full w-full sm:w-auto">
                  Sponsor an Artist <Heart className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-primary hover:bg-white hover:text-primary-hover px-8 py-4 text-lg rounded-full w-full sm:w-auto">
                  Coach a Team <Users className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.section>
      </motion.div>

      {lightbox.isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.content.type === 'video' ? (
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${lightbox.content.src.split('v=')[1]}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-in-picture"
                  allowFullScreen
                  className="w-full h-full rounded-lg"
                ></iframe>
              </div>
            ) : (
              <img src={lightbox.content.src} alt={lightbox.content.alt} className="w-full h-auto object-contain max-h-[90vh] rounded-lg" />
            )}
            <Button variant="ghost" size="icon" className="absolute -top-12 right-0 text-white" onClick={closeLightbox}>X</Button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default ArtsSportsCommunityLayout;