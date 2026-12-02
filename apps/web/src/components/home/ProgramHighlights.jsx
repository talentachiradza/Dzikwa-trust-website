import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, GraduationCap, Heart, TreePine } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ProgramHighlights = () => {
  const programs = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "Primary, secondary, and higher education support with ICT training and e-learning programs.",
      color: "from-primary-custom to-primary-custom",
      slug: "/programs"
    },
    {
      icon: Heart,
      title: "Wellbeing",
      description: "Nutrition, healthcare, performing arts, and girls' empowerment programs for holistic development.",
      color: "from-primary-custom to-primary-custom",
      slug: "/programs"
    },
    {
      icon: Users,
      title: "Edu4Talent",
      description: "Career guidance, mentoring, and entrepreneurship skills to unlock potential and create opportunities.",
      color: "from-primary-custom to-primary-custom",
      slug: "/programs"
    },
    {
      icon: TreePine,
      title: "RefoSec",
      description: "Environmental conservation through reforestation, animal husbandry, and sustainable agriculture.",
      color: "from-primary-custom to-primary-custom",
      slug: "/programs"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, ease: "easeOut" }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-light-custom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark-color mb-4">
            Our Pillars of Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We focus on four key areas to create lasting, holistic change in communities across Zimbabwe.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {programs.map((program) => {
            const IconComponent = program.icon;
            return (
              <motion.div
                key={program.title}
                variants={itemVariants}
                transition={{ duration: 0.5 }}
                className="group relative bg-white dark:bg-secondary-color rounded-2xl card-container text-center shadow-lg overflow-hidden card-hover"
              >
                <div className={`absolute -top-16 -right-16 w-32 h-32 bg-gradient-to-br ${program.color} rounded-2xl opacity-20 group-hover:opacity-30 group-hover:scale-150 transition-all duration-500`}></div>
                
                <div className="card-icon-wrapper-vertical">
                    <div className={`relative inline-block w-20 h-20 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-10 h-10 text-white" />
                    </div>
                </div>

                <h3 className="text-2xl font-bold text-dark-color card-title">{program.title}</h3>
                
                <p className="text-muted-foreground min-h-[100px] card-description mb-6">
                  {program.description}
                </p>
                <Link to={program.slug}>
                  <Button variant="outline" className="border-primary-custom text-primary-custom hover:bg-primary-custom hover:text-white rounded-full px-6 transition-all duration-300 group-hover:shadow-lg">
                    Learn More
                  </Button>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramHighlights;