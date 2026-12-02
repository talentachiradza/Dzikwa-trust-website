import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, BookOpen, ShieldCheck, ArrowRight } from 'lucide-react';

const SponsorPage = () => {
  const steps = [
    {
      title: "Choose a Child",
      description: "Browse profiles of children waiting for a sponsor. Learn about their stories, dreams, and the challenges they face.",
      icon: Heart
    },
    {
      title: "Make a Commitment",
      description: "Your monthly donation provides access to education, healthcare, nutrition, and a safe environment to thrive.",
      icon: BookOpen
    },
    {
      title: "Change a Life",
      description: "Receive regular updates and letters from your sponsored child and witness the incredible impact of your support.",
      icon: ShieldCheck
    }
  ];

  return (
    <>
      <Helmet>
        <title>Sponsor a Child - Dzikwa Trust</title>
        <meta name="description" content="Change a life by sponsoring a child's education and wellbeing. Your support provides hope and a brighter future." />
      </Helmet>

      <section className="relative py-32 bg-primary to-primary-custom overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Sponsor a Child
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Create a lasting bond and provide a child with the tools they need to build a brighter future.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark-custom mb-4">
              How Sponsorship Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A simple process that creates a profound and lasting impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center card-hover"
              >
                <div className="w-16 h-16 bg-primary-custom/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-8 h-8 text-primary-custom" />
                </div>
                <h3 className="text-xl font-bold text-dark-custom mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-16"
          >
            <Link to="/sponsor-a-child">
              <Button size="lg" className="rounded-full text-lg px-8 py-4 donation-pulse">
                Meet the Children <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                className="rounded-xl shadow-2xl w-full h-auto"
                alt="A smiling child holding a sponsorship letter" src="https://i.imgur.com/hKKNbuG.jpg" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-dark-custom mb-6">The Power of Your Support</h2>
              <p className="text-lg text-gray-600 mb-4">
                Your sponsorship is more than just a donation; it's a lifeline that provides stability, hope, and opportunity. It empowers a child to break the cycle of poverty and dream of a future they deserve.
              </p>
              <p className="text-lg text-gray-600">
                We also have the <strong>Edu4Talent</strong> initiative, where we match corporate sector needs with talented Dzikwa students for higher education sponsorships. This creates a direct path from education to employment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SponsorPage;