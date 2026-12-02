import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { TreePine, Sprout, Users, PlayCircle } from 'lucide-react';
import CountUpModule from 'react-countup';
// react-countup is a CommonJS package: in the production build its default export can arrive
// wrapped in an object, which crashed this page (React error #130). Unwrap it safely.
const CountUp = CountUpModule?.default ?? CountUpModule;
import BackButton from '@/components/ui/BackButton';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ReforestationProgramLayout = ({ program }) => {
  const [lightbox, setLightbox] = useState({ isOpen: false, content: null });

  const openLightbox = (content) => setLightbox({ isOpen: true, content });
  const closeLightbox = () => setLightbox({ isOpen: false, content: null });

  const handlePlayVideo = (src) => {
    openLightbox({ type: 'video', src });
  };

  const barChartData = {
    labels: Object.keys(program.stats.budget),
    datasets: [
      {
        label: 'Budget %',
        data: Object.values(program.stats.budget),
        backgroundColor: 'var(--primary-color)',
        borderColor: 'var(--link-hover-color)',
        borderWidth: 1,
        borderRadius: 5,
      },
    ],
  };

  const chartOptions = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      x: { ticks: { color: 'white' }, grid: { color: 'rgba(241, 245, 249, 0.1)' } },
      y: { ticks: { color: 'white' }, grid: { display: false } },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] } },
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
          className="relative h-[70vh] flex items-center text-white overflow-hidden"
          variants={itemVariants}
        >
          <div className="absolute inset-0 z-0">
            <img src={program.gallery[0].src} alt={program.gallery[0].alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-hover/80 to-primary/30"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={itemVariants}>
              <BackButton label="Back to Programs" className="text-white hover:text-white/80 hover:bg-white/10 mb-4" />
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-4xl md:text-7xl font-black tracking-tighter mb-4">{program.title}</motion.h1>
            <motion.p variants={itemVariants} className="text-xl md:text-2xl max-w-3xl">{program.description}</motion.p>
          </div>
        </motion.section>

        <motion.section className="py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-bold text-dark-custom mb-6">Our Green Mission</h2>
              <p className="text-lg text-dark-custom leading-relaxed">{program.details}</p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <TreePine className="w-12 h-12 mx-auto text-primary mb-2" />
                  <p className="text-3xl font-bold text-dark-custom"><CountUp end={program.stats.beneficiaries} duration={3} separator="," enableScrollSpy />+</p>
                  <p className="text-dark-custom/80">Beneficiaries</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <Sprout className="w-12 h-12 mx-auto text-primary mb-2" />
                  <p className="text-3xl font-bold text-dark-custom"><CountUp end={5000} duration={3} separator="," enableScrollSpy />+</p>
                  <p className="text-dark-custom/80">Seedlings Annually</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <img src={program.gallery[1].src} alt={program.gallery[1].alt} className="rounded-2xl shadow-lg w-full h-auto object-cover mt-12" />
              <img src={program.gallery[2].src} alt={program.gallery[2].alt} className="rounded-2xl shadow-lg w-full h-auto object-cover" />
            </motion.div>
          </div>
        </motion.section>

        <motion.section className="bg-primary-hover py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">Budget for Growth</h2>
            <div className="bg-primary/50 p-8 rounded-2xl shadow-inner">
              <Bar options={chartOptions} data={barChartData} />
            </div>
          </div>
        </motion.section>

        <motion.section className="py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-dark-custom mb-12 text-center">Join the Movement</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {program.gallery.slice(0, 3).map((item, index) => (
                <motion.div
                  key={index}
                  className="relative rounded-2xl shadow-lg overflow-hidden group cursor-pointer h-96"
                  onClick={() => item.type === 'video' ? handlePlayVideo(item.src) : openLightbox(item)}
                  variants={itemVariants}
                >
                  <img src={item.src} alt={item.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.type === 'video' ? (
                      <PlayCircle className="w-20 h-20 text-white/80" />
                    ) : (
                      <p className="text-white font-bold text-2xl text-center p-4">{item.alt}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section className="bg-primary py-20 text-white" variants={itemVariants}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">Plant a Seed of Hope</h2>
            <p className="text-xl text-light-custom/90 max-w-2xl mx-auto mb-8">Your contribution helps us restore ecosystems and build a sustainable future.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donate">
                <Button size="lg" className="bg-white text-primary-hover hover:bg-secondary px-8 py-4 text-lg rounded-full w-full sm:w-auto">
                  Donate to Reforest <TreePine className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-primary hover:bg-white hover:text-primary-hover px-8 py-4 text-lg rounded-full w-full sm:w-auto">
                  Volunteer with Us <Users className="ml-2 w-5 h-5" />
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

export default ReforestationProgramLayout;