import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle, BarChart2, Users, FileText, PlayCircle, X } from 'lucide-react';
import ReactPlayer from 'react-player';
import BackButton from '@/components/ui/BackButton';

const galleryItems = [{
  type: 'image',
  src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak4.jpg',
  alt: 'Community positive parenting workshop'
}, {
  type: 'image',
  src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak5.jpg',
  alt: 'Girl child empowerment through employability skills training'
}, {
  type: 'image',
  src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oakhero.jpg',
  alt: 'Anti-drug and substance abuse advocacy campaign',
  thumbnail: ''
}, {
  type: 'image',
  src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak2.jpg',
  alt: 'Students engaged in a group discussion'
}, {
  type: 'image',
  src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak1.jpg',
  alt: 'Community members collaborating on a project'
}, {
  type: 'image',
  src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oakhero.jpg',
  alt: 'A research survey being conducted in the community'
}];
const CaseStudyPage = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };
  return <>
      <Helmet>
        <title>OAK Foundation Case Study - Dzikwa Trust</title>
        <meta name="description" content="An in-depth look at the OAK Foundation partnership and its impact on transforming child protection systems in Ward 39." />
      </Helmet>

      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        {/* Hero Section */}
        <motion.section className="relative py-40 bg-cover bg-center text-white" style={{
        backgroundImage: "url('https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak1.jpg')"
      }} variants={itemVariants}>
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BackButton label="Back to Programs" className="text-white hover:text-white/80 hover:bg-white/10 mb-4" />
            <h1 className="text-4xl md:text-6xl font-bold">OAK Foundation Partnership</h1>
            <p className="mt-4 text-xl md:text-2xl max-w-3xl">A Case Study on Transforming Child Protection Systems</p>
          </div>
        </motion.section>

        {/* Main Content */}
        <div className="bg-light-custom">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div className="grid grid-cols-1 lg:grid-cols-3 gap-12" variants={containerVariants}>
              {/* Left Sidebar */}
              <motion.div className="lg:col-span-1 space-y-8" variants={itemVariants}>
                <div className="p-6 bg-white rounded-xl shadow-md">
                  <h3 className="text-2xl font-bold text-dark-custom mb-4">Project Overview</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start"><strong className="w-24 font-semibold">Partner:</strong> OAK Foundation and HOSPAZ</li>
                    <li className="flex items-start"><strong className="w-24 font-semibold">Focus:</strong> Child Protection</li>
                    <li className="flex items-start"><strong className="w-24 font-semibold">Location:</strong> 3147 Rujeko Street Dzivarasekwa 1</li>
                    <li className="flex items-start"><strong className="w-24 font-semibold">Timeline:</strong> 2023 - 2027 </li>
                  </ul>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-md">
                  <h3 className="text-2xl font-bold text-dark-custom mb-4">Key Objectives</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> Enhance collaboration for better child protection and train 80 parents in positive parenting</li>
                    <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> To establish an Out of School Sisterhood Initiative with 60 girl participants in all three wards</li>
                    <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> Skills and rights training for 20 dropout girls and young women.</li>
                    <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> Advocacy for child protection and girls education, including a school dropout database.</li>
                    <li className="flex items-center gap-3"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> To build the capacity of 30 CPC members and Church Animators in PSEA, child and women rights training and para legal training.</li>
                  </ul>
                </div>
              </motion.div>

              {/* Right Content */}
              <motion.div className="lg:col-span-2 space-y-12" variants={itemVariants}>
                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-4">The Challenge</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Dzikwa Trust Fund is committed to promote children and women rights through empowerment and capacity building projects in order to strengthen child protection systems of the community. Through research based programming projects that are designed to ensure effective implementation. After an in-depth qualitative research titled the Dynamics of Child Prostitution in a ‘Zone of Deterioration’ A Case of Dzivarasekwa in 2019 conducted by Alouis T Sagota. <br /> Dzikwa Trust formulated a project titled Enhancing Child Protection Systems and Empowering Adolescent Girls and combating the problems of Drug and Substance Abuse and Violence against children in Dzivarasekwa. This project was accepted and is funded by OAK Foundation and is to be implemented for four years. The project involved capacity building, anti-drug and substance abuse advocacy, girl child empowerment through employability skills training and community positive parenting workshops. This project has a strong advocacy component and in the process a research survey was conducted to establish the number of children dropping out of school in Ward 39 Dzivarasekwa.
                  </p>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-4">Our Approach</h2>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">Is to adopt a research based strategy to establish community challenges affecting children and youths and design project interventions that address the problems in partnership with community stakeholders. </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <BarChart2 className="w-8 h-8 text-primary-custom mb-3" />
                      <h4 className="font-bold text-xl mb-2">Data-Driven Intervention</h4>
                      <p className="text-gray-600">Utilized research to identify root causes and tailor interventions effectively.</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                      <Users className="w-8 h-8 text-primary-custom mb-3" />
                      <h4 className="font-bold text-xl mb-2">Community Workshops</h4>
                      <p className="text-gray-600">Design research based toolkits for facilitating transformational workshops with parents, teachers, ZRP Officers, community leadership. And to build the capacity of CCWs and the church to enhance child protection systems of the community. </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-4">Project in Action</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {galleryItems.map((item, index) => <motion.div key={index} className="group relative overflow-hidden rounded-lg shadow-md cursor-pointer" onClick={() => setSelectedItem(item)} variants={itemVariants}>
                        <img className="w-full h-40 object-cover transform transition-transform duration-300 group-hover:scale-110" alt={item.alt} src={item.type === 'video' ? item.thumbnail : item.src} />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                          {item.type === 'video' && <PlayCircle className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />}
                        </div>
                      </motion.div>)}
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-dark-custom mb-4">Impact & Results</h2>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    The 4-year journey has yielded significant, measurable results, demonstrating the power of a community-centric approach to child protection.
                  </p>
                  <div className="bg-white p-8 rounded-xl shadow-md">
                    <h4 className="font-bold text-2xl mb-4 text-center">Key Achievements</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
                      <div>
                        <p className="text-4xl font-bold text-primary-custom">45%</p>
                        <p className="text-gray-600">Reduction in school dropout rates</p>
                      </div>
                      <div>
                        <p className="text-4xl font-bold text-primary-custom">2000+</p>
                        <p className="text-gray-600">Community members engaged</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <Button size="lg" className="rounded-full">
                    <FileText className="mr-2 h-5 w-5" /> Download Full Report
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedItem && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedItem(null)}>
            <motion.div className="relative" initial={{
          scale: 0.5
        }} animate={{
          scale: 1
        }} exit={{
          scale: 0.5
        }} onClick={e => e.stopPropagation()}>
              {selectedItem.type === 'image' ? <img src={selectedItem.src} alt={selectedItem.alt} className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" /> : <div className="w-[90vw] h-[50.625vw] max-w-4xl max-h-[calc(90vh-50px)] aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
                  <ReactPlayer url={selectedItem.src} width="100%" height="100%" controls playing />
                </div>}
              <motion.button onClick={() => setSelectedItem(null)} className="absolute -top-3 -right-3 bg-white rounded-full p-2 text-dark-custom" whileHover={{
            scale: 1.1,
            rotate: 90
          }} whileTap={{
            scale: 0.9
          }}>
                <X size={24} />
              </motion.button>
            </motion.div>
          </motion.div>}
      </AnimatePresence>
    </>;
};
export default CaseStudyPage;