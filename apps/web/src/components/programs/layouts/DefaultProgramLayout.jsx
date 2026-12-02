import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Heart, Users, PlayCircle, Monitor, ArrowLeft } from 'lucide-react';
import BackButton from '@/components/ui/BackButton';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const DefaultProgramLayout = ({ program }) => {
  const [showMore, setShowMore] = useState(false);
  const [lightbox, setLightbox] = useState({ isOpen: false, content: null });

  const openLightbox = (content) => setLightbox({ isOpen: true, content });
  const closeLightbox = () => setLightbox({ isOpen: false, content: null });

  const handlePlayVideo = (src) => {
    openLightbox({ type: 'video', src });
  };
  
  const isIctProgram = program.slug === 'ict-training';

  const icdlData = {
    labels: ['Image Editing', 'Digital Marketing', 'Computing', 'Computer and Online Essentials', 'Documents', 'Presentations', 'Spreadsheets', 'Project Planning', 'Information Literacy', 'Data Analytics', 'AI', 'Robotics', 'Coding Principles', 'Cyber Security', 'IT Security'],
    datasets: [
      {
        label: 'ICDL Pass Rate (%)',
        data: [100, 100, 100, 92, 79, 89, 90, 100, 93, 33, 82, 100, 71, 67, 100],
        backgroundColor: 'var(--primary-color)',
        borderColor: 'var(--link-hover-color)',
        borderWidth: 1,
        borderRadius: 5,
      },
    ],
  };

  const icdlOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Dzikwa Trust ICDL Pass Rate (2021-2025)',
        font: { size: 18, weight: 'bold' },
        color: 'var(--dark-color)',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Pass Rate: ${context.raw}%`;
          }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: 'var(--dark-color)', font: { size: 10 } },
        grid: { display: false }
      },
      y: {
        ticks: {
          color: 'var(--dark-color)',
          callback: function(value) {
            return value + '%';
          }
        },
        max: 110,
        grid: { color: 'rgba(0,0,0,0.05)' }
      },
    },
  };

  const barChartData = {
    labels: ['2022', '2023', '2024'],
    datasets: [
      {
        label: 'Beneficiaries',
        data: [program.stats.beneficiaries - 150, program.stats.beneficiaries - 70, program.stats.beneficiaries],
        backgroundColor: 'var(--primary-color)',
        borderColor: 'var(--primary-color)',
        borderWidth: 1,
      },
    ],
  };

  const pieChartData = {
    labels: Object.keys(program.stats.budget),
    datasets: [
      {
        label: 'Budget Allocation %',
        data: Object.values(program.stats.budget),
        backgroundColor: ['var(--primary-color)', 'var(--accent-color)', 'rgba(75, 192, 192, 0.7)', 'rgba(153, 102, 255, 0.7)'],
        borderColor: ['var(--primary-color)', 'var(--accent-color)', 'rgba(75, 192, 192, 1)', 'rgba(153, 102, 255, 1)'],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, font: { size: 18 } },
    },
    animation: { duration: 2000, easing: 'easeInOutQuad' }
  };

  return (
    <>
      <Helmet>
        <title>{`${program.title} - Dzikwa Trust`}</title>
        <meta name="description" content={program.description} />
      </Helmet>

      <motion.section 
        className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 z-0">
            <img 
                src={program.gallery[0].src}
                alt={`${program.title} program in action`}
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <BackButton label="Back to Programs" className="text-white hover:text-white/80 hover:bg-white/10" />
            </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mt-4 mb-6"
          >
            {program.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            {program.description}
          </motion.p>
        </div>
      </motion.section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-light-custom p-8 rounded-xl shadow-md border"
            >
                <h2 className="text-3xl font-bold text-dark-custom mb-6">Program Details</h2>
                <div className={`text-lg text-dark-custom/90 leading-relaxed transition-all duration-500 ease-in-out ${showMore ? 'max-h-full' : 'max-h-32 overflow-hidden'}`}>
                    {program.details}
                </div>
                <Button onClick={() => setShowMore(!showMore)} variant="link" className="px-0 mt-4">
                    {showMore ? 'Show Less' : 'Learn More...'}
                </Button>
            </motion.div>
        </div>
      </section>

      <section className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-dark-custom mb-12 text-center">Gallery & Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {program.gallery.map((item, index) => (
                    <motion.div 
                        key={index}
                        className="relative rounded-xl shadow-lg overflow-hidden group cursor-pointer" 
                        onClick={() => item.type === 'video' ? handlePlayVideo(item.src) : openLightbox(item)}
                        whileHover={{ y: -5 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <img src={item.src} alt={item.alt} className="w-full h-80 object-cover" />
                        {item.type === 'video' && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <PlayCircle className="w-20 h-20 text-white/80" />
                            </div>
                        )}
                        <p className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent text-white font-bold text-lg">{item.alt}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-dark-custom mb-12 text-center">Program Impact & Statistics</h2>
            {isIctProgram ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="h-[500px] p-4 bg-gray-50 rounded-2xl shadow-inner"
              >
                <Bar options={icdlOptions} data={icdlData} />
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                  >
                      <Bar options={{...chartOptions, plugins: {...chartOptions.plugins, title: {...chartOptions.plugins.title, text: 'Beneficiaries Growth Over 3 Years'}}}} data={barChartData} />
                  </motion.div>
                  <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="max-w-md mx-auto"
                  >
                      <Pie options={{...chartOptions, plugins: {...chartOptions.plugins, title: {...chartOptions.plugins.title, text: 'Budget Allocation'}}}} data={pieChartData} />
                  </motion.div>
              </div>
            )}
        </div>
      </section>

      <section className="py-20 bg-light-custom">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-16 text-center"
            >
                <h2 className="text-3xl font-bold text-dark-custom mb-4">
                    Make a Difference Today
                </h2>
                <p className="text-xl text-dark-custom/90 max-w-2xl mx-auto mb-8">
                    Your contribution directly supports this program and helps us create a lasting impact in the community.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/donate">
                        <Button size="lg" className="bg-primary-custom hover:bg-primary-hover text-primary px-8 py-4 text-lg donation-pulse rounded-full">
                           {isIctProgram ? 'Support Digital Skills' : 'Donate to this Program'}
                            {isIctProgram ? <Monitor className="ml-2 w-5 h-5" /> : <Heart className="ml-2 w-5 h-5" />}
                        </Button>
                    </Link>
                    <Link to="/contact">
                        <Button size="lg" variant="outline" className="border-primary-custom text-primary-custom hover:bg-primary-custom hover:text-white px-8 py-4 text-lg rounded-full">
                            Volunteer With Us
                            <Users className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </motion.div>
        </div>
      </section>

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

export default DefaultProgramLayout;