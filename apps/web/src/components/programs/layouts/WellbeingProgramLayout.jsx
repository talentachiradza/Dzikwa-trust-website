import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Heart, Users, Stethoscope, PlayCircle } from 'lucide-react';
import CountUpModule from 'react-countup';
// react-countup is a CommonJS package: in the production build its default export can arrive
// wrapped in an object, which crashed this page (React error #130). Unwrap it safely.
const CountUp = CountUpModule?.default ?? CountUpModule;
import BackButton from '@/components/ui/BackButton';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const WellbeingProgramLayout = ({ program }) => {
  const [lightbox, setLightbox] = useState({ isOpen: false, content: null });

  const openLightbox = (content) => setLightbox({ isOpen: true, content });
  const closeLightbox = () => setLightbox({ isOpen: false, content: null });

  const handlePlayVideo = (src) => {
    openLightbox({ type: 'video', src });
  };

  const mealsData = {
    labels: ['2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Hot Meals Served',
        data: [78516, 134918, 93422, 71541, 75655, 74034, 60611, 74155, 83758, 88274, 82790, 99788, 172093, 229175, 151291, 161000, 130642],
        backgroundColor: 'var(--primary-color)',
        borderColor: 'var(--link-hover-color)',
        borderWidth: 1,
        borderRadius: 5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: 'var(--dark-color)',
          font: {
            size: 14,
          },
        },
      },
      title: {
        display: true,
        text: 'Dzikwa Trust Kitchen: Annual Number of Hot Meals 2008-2024',
        color: 'var(--dark-color)',
        font: {
          size: 18,
          weight: 'bold',
        },
      },
    },
    scales: {
      x: {
        ticks: { color: 'var(--dark-color)' },
        grid: { display: false },
      },
      y: {
        ticks: { color: 'var(--dark-color)' },
        grid: { color: 'rgba(0, 0, 0, 0.05)' },
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.7, ease: 'circOut' } },
  };

  // Logic to determine if chart should be shown
  // We hide it for specific subsections as requested: Birth Certificates, Girls' Empowerment, Health Care
  const hideChartForSections = [
    'birth certificate',
    'identity',
    'girls\' empowerment',
    'mentoring',
    'health care'
  ];
  
  const shouldShowChart = !hideChartForSections.some(section => 
    program.title.toLowerCase().includes(section)
  );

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
          className="relative py-20 md:py-28"
          variants={itemVariants}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.div variants={itemVariants}>
                <BackButton label="Back to Programs" className="text-primary hover:text-primary-hover mb-4" />
              </motion.div>
              <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-primary-hover tracking-tight mb-4">{program.title}</motion.h1>
              <motion.p variants={itemVariants} className="text-xl md:text-2xl max-w-3xl text-primary">{program.description}</motion.p>
            </div>
            <motion.div variants={itemVariants} className="relative w-full h-80">
              <img src={program.gallery[0].src} alt={program.gallery[0].alt} className="absolute w-full h-full object-cover rounded-3xl shadow-2xl transform rotate-3" />
              <img src={program.gallery[1].src} alt={program.gallery[1].alt} className="absolute w-full h-full object-cover rounded-3xl shadow-2xl transform -rotate-3" />
            </motion.div>
          </div>
        </motion.section>

        <motion.section className="py-20 bg-white" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-dark-custom mb-6">Our Approach to Wellbeing</h2>
              <p className="text-lg text-dark-custom/80 leading-relaxed">{program.details}</p>
            </div>
          </div>
        </motion.section>

        <motion.section className="py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-dark-custom mb-12 text-center">A Glimpse of Joy</h2>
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

        <motion.section className="bg-white py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-dark-custom mb-6 text-center">Impact & Allocation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 text-center items-center">
              <div className="bg-secondary p-6 rounded-2xl">
                <Stethoscope className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="text-4xl font-bold text-dark-custom">
                  <CountUp end={program.stats.beneficiaries} duration={3} enableScrollSpy />
                </h3>
                <p className="text-dark-custom/80 text-lg">Lives Touched</p>
              </div>
              <div className="bg-secondary p-6 rounded-2xl">
                <Heart className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="text-4xl font-bold text-dark-custom">
                  <CountUp end={2.2} decimals={1} duration={3} enableScrollSpy />M+
                </h3>
                <p className="text-dark-custom/80 text-lg">Total Meals Served</p>
              </div>
            </div>
            
            {shouldShowChart && (
              <div className="mt-12 h-[500px] p-4 bg-gray-50 rounded-2xl shadow-inner">
                <Bar options={chartOptions} data={mealsData} />
              </div>
            )}
          </div>
        </motion.section>

        <motion.section className="bg-primary-hover py-20 text-white" variants={itemVariants}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Become a Wellbeing Champion</h2>
            <p className="text-xl text-light-custom/80 max-w-2xl mx-auto mb-8">Your support provides essential care and brings smiles to many faces.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donate">
                <Button size="lg" className="bg-white text-primary-hover hover:bg-secondary px-8 py-4 text-lg rounded-full w-full sm:w-auto">
                  Donate for Health <Heart className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-primary hover:bg-white hover:text-primary-hover px-8 py-4 text-lg rounded-full w-full sm:w-auto">
                  Volunteer Your Time <Users className="ml-2 w-5 h-5" />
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

export default WellbeingProgramLayout;