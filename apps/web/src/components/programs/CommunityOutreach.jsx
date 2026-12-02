import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, PlayCircle, ArrowRight, Award, Shield, HeartHandshake as Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRef } from 'react';
import CountUpModule from 'react-countup';
// react-countup is a CommonJS package: in the production build its default export can arrive
// wrapped in an object, which crashed this page (React error #130). Unwrap it safely.
const CountUp = CountUpModule?.default ?? CountUpModule;
import { Link } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Counter = ({ end, duration = 2, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <span ref={ref}>
      {isInView ? <CountUp end={end} duration={duration} separator="," suffix={suffix} /> : '0'}
    </span>
  );
};

const pieOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#4b5563', // text-gray-600
        font: {
          family: "'Open Sans', sans-serif",
          size: 12,
        },
        padding: 15,
        boxWidth: 12,
      },
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          let label = context.label || '';
          if (label) {
            label += ': ';
          }
          if (context.parsed !== null) {
            label += context.parsed + '%';
          }
          return label;
        }
      }
    }
  },
  elements: {
    arc: {
      borderWidth: 2,
      borderColor: '#f9fafb', // bg-light-custom
    },
  },
};


const GrantCard = ({ item }) => {
    return (
        <motion.div variants={item.variants} className="bg-white rounded-2xl card-container shadow-2xl flex flex-col">
            <div>
                <div className="card-icon-wrapper-horizontal">
                    <div className="w-16 h-16 bg-primary-custom/10 rounded-full flex items-center justify-center">
                        <item.icon className="w-8 h-8 text-primary-custom" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-dark-custom mb-0">{item.title}</h3>
                </div>
                <p className="card-description text-base text-gray-600 min-h-[60px]">
                    {item.description}
                </p>
            </div>
            <div className="flex-grow mt-8 flex flex-col justify-center">
                <h4 className="text-xl font-bold text-dark-custom text-center mb-4">{item.statsTitle}</h4>
                <div className="relative w-full h-64 bg-light-custom p-4 rounded-lg">
                    <Pie data={item.chartData} options={pieOptions} />
                </div>
            </div>
            <div className="mt-auto pt-8">
                <Link to={item.link}>
                    <Button className="rounded-full w-full">
                        Explore Program <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </Link>
            </div>
        </motion.div>
    );
};


const CommunityOutreach = () => {
    const handlePlayVideo = () => {
        window.open('https://youtu.be/VMXlLSKznjo?si=LkjeYd9es4oykOpG', '_blank');
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: 'easeOut',
            },
        },
    };

    const grantData = [
        {
            icon: Award,
            title: "MFA Grant Project",
            description: "Empowering vulnerable girls and young women with FREE ICT training, employability skills, and entrepreneurship education.",
            statsTitle: "Impact Distribution",
            chartData: {
                labels: ['Female Participants', 'Male Participants', 'Success Rate'],
                datasets: [{
                    data: [88, 12, 97],
                    backgroundColor: ['#ef4444', '#f97316', '#84cc16'],
                    hoverBackgroundColor: ['#dc2626', '#ea580c', '#65a30d'],
                }]
            },
            link: "/mfa-grant-project",
            variants: itemVariants,
        },
        {
            icon: Shield,
            title: "OAK Foundation Grant",
            description: "A partnership to strengthen community-based child protection systems, creating a safer environment for every child.",
            statsTitle: "Focus Areas",
            chartData: {
                labels: ['Child Protection', 'Community Mobilization', 'System Strengthening', 'Psychosocial Support'],
                datasets: [{
                    data: [40, 25, 20, 15],
                    backgroundColor: ['#3b82f6', '#14b8a6', '#8b5cf6', '#ec4899'],
                    hoverBackgroundColor: ['#2563eb', '#0d9488', '#7c3aed', '#d946ef'],
                }]
            },
            link: "/oak-foundation-grant",
            variants: itemVariants,
        },
        {
            icon: Handshake,
            title: "Canadian Grant",
            description: "'Boys for Gender Equality' - Engaging boys and young men as active partners and allies in achieving gender justice.",
            statsTitle: "Program Components",
            chartData: {
                labels: ['Mentorship', 'Community Projects', 'Advocacy', 'Partnerships'],
                datasets: [{
                    data: [35, 30, 20, 15],
                    backgroundColor: ['#facc15', '#a3e635', '#22d3ee', '#c084fc'],
                    hoverBackgroundColor: ['#eab308', '#84cc16', '#06b6d4', '#a855f7'],
                }]
            },
            link: "/canadian-grant",
            variants: itemVariants,
        },
    ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white text-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
          poster="https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/hero1.jpg"
        >
        </video>
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <motion.div 
            className="relative z-20 px-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tight">
            Community Outreach & Employability
          </motion.h2>
          <motion.div variants={itemVariants} className="mt-8 text-5xl md:text-7xl font-bold text-white">
            <Counter end={1600} />+
          </motion.div>
          <motion.p variants={itemVariants} className="mt-2 text-2xl md:text-3xl font-light">
            Lives Transformed
          </motion.p>
          <motion.div variants={itemVariants} className="mt-12">
            <Button size="lg" className="bg-primary hover:bg-primary-custom text-white font-semibold px-8 py-4 text-lg donation-pulse rounded-full" onClick={handlePlayVideo}>
                Watch Their Story
                <PlayCircle className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Project Showcase */}
      <section className="py-24 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                 <h2 className="text-3xl md:text-5xl font-bold text-dark-custom">Our Key Initiatives</h2>
                 <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                    These flagship projects, supported by our esteemed partners, are at the heart of our community impact, driving change and creating opportunities.
                 </p>
            </div>
            <motion.div 
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={containerVariants}
            >
                {grantData.map((item, index) => (
                    <GrantCard key={index} item={item} />
                ))}
            </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CommunityOutreach;