import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, BrainCircuit, Briefcase, Users, Award, PlayCircle, X } from 'lucide-react';
import ReactPlayer from 'react-player';
import BackButton from '@/components/ui/BackButton';

const skills = [
  { icon: BookOpen, title: 'Core Employability', description: 'CV writing, interview skills, and workplace etiquette.' },
  { icon: BrainCircuit, title: 'Digital & Financial Literacy', description: 'Budgeting, saving, and using digital tools for finance.' },
  { icon: Briefcase, title: 'Entrepreneurship', description: 'Business planning, marketing, and startup management.' },
  { icon: Users, title: 'Mentorship & Networking', description: 'Connecting youth with industry professionals.' },
];

const galleryItems = [
  { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/mfa.jpg', alt: 'Students in a digital literacy class' },
  { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/maf3.jpg', alt: 'An interactive entrepreneurship workshop' },
  { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/mfa2.jpg', alt: 'A young woman sharing her success story', thumbnail: '' },
  { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/maf3.jpg', alt: 'One-on-one mentorship session' },
  { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/mfa2.jpg', alt: 'A group of young entrepreneurs planning their business' },
  { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/mfa.jpg', alt: 'Collaborative session using modern technology' },
];

const ProjectDetailPage = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <Helmet>
        <title>Finland MFA Project Details - Dzikwa Trust</title>
        <meta name="description" content="Details on the 'Unlocking Digital Potential' project, funded by the Ministry for Foreign Affairs of Finland." />
      </Helmet>

      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        {/* Hero Section */}
        <motion.section
          className="relative py-40 bg-cover bg-center text-white"
          style={{ backgroundImage: "url('https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/maf3.jpg')" }}
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-primary-custom/70"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BackButton label="Back to Programs" className="text-white hover:text-white/80 hover:bg-white/10 mb-4" />
            <h1 className="text-4xl md:text-6xl font-bold">Unlocking Digital Potential</h1>
            <p className="mt-4 text-xl md:text-2xl max-w-3xl">A Project by Dzikwa Trust & Ministry for Foreign Affairs of Finland</p>
          </div>
        </motion.section>

        {/* Main Content */}
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div className="grid grid-cols-1 lg:grid-cols-3 gap-12" variants={containerVariants}>

              {/* Left Content */}
              <motion.div className="lg:col-span-2 space-y-12" variants={itemVariants}>
                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-4">Project Vision</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    The "Unlocking Digital Potential" project is a three-year initiative (2023-2026) designed to equip young people, particularly young women, with the essential skills needed to thrive in the modern economy. By focusing on digital literacy, employability, and entrepreneurship, we aim to bridge the opportunity gap and foster a new generation of innovators and leaders in Zimbabwe.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-6">Core Skill Areas</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={index}
                        className="bg-light-custom p-6 rounded-xl shadow-sm"
                        variants={itemVariants}
                      >
                        <skill.icon className="w-10 h-10 text-primary-custom mb-4" />
                        <h4 className="font-bold text-xl mb-2">{skill.title}</h4>
                        <p className="text-gray-600">{skill.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-4">Project in Action</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {galleryItems.map((item, index) => (
                      <motion.div
                        key={index}
                        className="group relative overflow-hidden rounded-lg shadow-md cursor-pointer"
                        onClick={() => setSelectedItem(item)}
                        variants={itemVariants}
                      >
                        <img
                          className="w-full h-40 object-cover transform transition-transform duration-300 group-hover:scale-110"
                          alt={item.alt}
                          src={item.type === 'video' ? item.thumbnail : item.src} />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                          {item.type === 'video' && (
                            <PlayCircle className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-4">Success Stories</h2>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Meet some of the inspiring individuals who have transformed their lives through this program.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="text-center">
                      <img className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" alt="Portrait of a young woman smiling" src="https://images.unsplash.com/photo-1648046016726-9260b555902b" />
                      <h4 className="font-bold text-lg">Tendai M.</h4>
                      <p className="text-primary-custom font-semibold">Graphic Designer & Entrepreneur</p>
                      <p className="text-gray-600 mt-2 text-sm">"The digital skills I learned opened up a new world. I now run my own small design agency."</p>
                    </div>
                    <div className="text-center">
                      <img className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" alt="Portrait of a young man in an office" src="https://images.unsplash.com/photo-1698502744222-b96f0e7b393a" />
                      <h4 className="font-bold text-lg">John D.</h4>
                      <p className="text-primary-custom font-semibold">IT Support Specialist</p>
                      <p className="text-gray-600 mt-2 text-sm">"This program gave me the confidence and certification to land my first corporate job."</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Sidebar */}
              <motion.div className="lg:col-span-1 space-y-8" variants={itemVariants}>
                <div className="p-6 bg-light-custom rounded-xl shadow-md">
                  <h3 className="text-2xl font-bold text-dark-custom mb-4">Project Goals</h3>
                  <ul className="space-y-4 text-gray-700">
                    <li className="flex items-start gap-3">
                      <Award className="text-accent-color w-6 h-6 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-bold">Train 400 students annually</p>
                        <p className="text-sm">Totaling 1,200+ over three years.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Award className="text-accent-color w-6 h-6 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-bold">85% Female Beneficiaries</p>
                        <p className="text-sm">Prioritizing empowerment for young women.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Award className="text-accent-color w-6 h-6 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-bold">Create 100+ New Businesses</p>
                        <p className="text-sm">Fostering a culture of entrepreneurship.</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="p-6 bg-primary-custom text-white rounded-xl shadow-lg text-center">
                  <h3 className="text-2xl font-bold mb-4">Want to get involved?</h3>
                  <p className="mb-6">Your support can help us expand this program and reach even more young people.</p>
                  <Link to="/donate">
                    <Button size="lg" variant="outline" className="bg-white text-primary-custom hover:bg-gray-100 rounded-full w-full">
                      Support this Project
                    </Button>
                  </Link>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              className="relative"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.type === 'image' ? (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
                />
              ) : (
                <div className="w-[90vw] h-[50.625vw] max-w-4xl max-h-[calc(90vh-50px)] aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
                  <ReactPlayer
                    url={selectedItem.src}
                    width="100%"
                    height="100%"
                    controls
                    playing
                  />
                </div>
              )}
              <motion.button
                onClick={() => setSelectedItem(null)}
                className="absolute -top-3 -right-3 bg-white rounded-full p-2 text-dark-custom"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={24} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectDetailPage;