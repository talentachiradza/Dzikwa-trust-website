import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ProgramList from '@/components/programs/ProgramList';
import CommunityOutreach from '@/components/programs/CommunityOutreach';
import { programsData } from '@/components/programs/data';
import { supabase } from '@/lib/customSupabaseClient';
import { Award, Users, TrendingUp, Target, BookOpen, Heart, TreePine, Paintbrush, ArrowRight, Lightbulb, Shield, HeartHandshake as Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const iconMap = {
  Award,
  Users,
  TrendingUp,
  Target,
  BookOpen,
  Heart,
  TreePine,
  Paintbrush,
  Lightbulb,
  Shield,
  Handshake
};

const ProgramsPage = () => {
  const [expandedProgram, setExpandedProgram] = useState(null);
  const [vision, setVision] = useState(null);
  const [pillars, setPillars] = useState([]);
  const [grants, setGrants] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [visionData, pillarsData, grantsData, statsData] = await Promise.all([
        supabase.from('programs_vision').select('*').single(),
        supabase.from('programs_pillars').select('*').order('order_position', { ascending: true }),
        supabase.from('programs_grants').select('*').order('order_position', { ascending: true }),
        supabase.from('programs_stats').select('*').eq('section_type', 'programs').order('order_position', { ascending: true })
      ]);

      if (visionData.data) setVision(visionData.data);
      if (pillarsData.data) setPillars(pillarsData.data);
      if (grantsData.data) setGrants(grantsData.data);
      if (statsData.data) setStats(statsData.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (programId) => {
    setExpandedProgram(expandedProgram === programId ? null : programId);
  };

  const defaultStats = [
    { number_value: '308', description: 'Students Educated', icon: 'Users' },
    { number_value: '1,200', description: 'Lives Touched', icon: 'TrendingUp' },
    { number_value: '10,000+', description: 'Trees Planted', icon: 'Target' },
    { number_value: '450+', description: 'Youth in Arts & Sports', icon: 'Award' }
  ];

  const displayStats = stats.length > 0 ? stats : defaultStats;

  return (
    <>
      <Helmet>
        <title>Our Programs - Dzikwa Trust</title>
        <meta name="description" content="Explore Dzikwa Trust's comprehensive programs in education, wellbeing, reforestation, and community development." />
      </Helmet>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary to-primary-hover text-white section-spacing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold mb-6"
          >
            Our Programs
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Comprehensive initiatives transforming lives through education, health, environment, and community development
          </motion.p>
        </div>
      </div>

      {/* Vision Section */}
      {vision && (
        <section className="section-spacing bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl font-bold text-dark-custom mb-6">{vision.title}</h2>
                <p className="text-lg text-dark-custom/80 leading-relaxed whitespace-pre-line">
                  {vision.description}
                </p>
              </motion.div>
              {vision.side_image_url && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <img
                    src={vision.side_image_url}
                    alt={vision.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Pillars Section */}
      {pillars.length > 0 && (
        <section className="section-spacing bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-dark-custom mb-4">Our Pillars</h2>
              <p className="text-xl text-dark-custom/80 max-w-2xl mx-auto">
                The foundation of our comprehensive approach to community development
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((pillar, index) => {
                const IconComponent = iconMap[pillar.icon_url] || Lightbulb;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-xl transition-shadow border-border hover:border-primary/20">
                      <CardHeader>
                        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                          <IconComponent className="w-7 h-7 text-primary" />
                        </div>
                        <CardTitle className="text-2xl">{pillar.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed">
                          {pillar.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Grants Section - Our Key Initiatives */}
      {grants.length > 0 && (
        <section className="section-spacing bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-dark-custom mb-4">Our Key Initiatives</h2>
              <p className="text-xl text-dark-custom/80 max-w-2xl mx-auto">
                Strategic partnerships and grant-funded programs driving transformative change
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {grants.map((grant, index) => {
                const IconComponent = iconMap[grant.icon_url] || Award;
                return (
                  <motion.div
                    key={grant.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-xl transition-shadow flex flex-col border-border hover:border-primary/20">
                      <CardHeader>
                        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                          <IconComponent className="w-7 h-7 text-primary" />
                        </div>
                        <CardTitle className="text-2xl">{grant.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <CardDescription className="text-base leading-relaxed mb-6 flex-1">
                          {grant.description}
                        </CardDescription>
                        <Button variant="outline" className="w-full rounded-full hover:bg-primary hover:text-white" asChild>
                          <Link to={`/programs/${grant.title.toLowerCase().replace(/\s+/g, '-')}`}>
                            Learn More <ArrowRight className="ml-2 w-4 h-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Program Areas Section */}
      <section className="section-spacing bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-dark-custom mb-4">Program Areas</h2>
            <p className="text-xl text-dark-custom/80 max-w-2xl mx-auto">
              Click on each program to explore our sub-programs and learn how we're making a difference
            </p>
          </motion.div>

          <ProgramList
            programs={programsData}
            expandedProgram={expandedProgram}
            onToggle={handleToggle}
          />
        </div>
      </section>

      {/* Community Outreach Section */}
      <CommunityOutreach />

      {/* Stats Section */}
      <section className="section-spacing bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-dark-custom mb-4">Our Impact</h2>
            <p className="text-xl text-dark-custom/80 max-w-2xl mx-auto">
              Measurable results across our programs, creating lasting change in our community
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayStats.map((stat, index) => {
              const IconComponent = iconMap[stat.icon] || Award;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-light-custom p-6 md:p-8 rounded-2xl text-center shadow-md hover:shadow-lg transition-shadow border"
                >
                  <IconComponent className="w-10 h-10 md:w-12 md:h-12 mx-auto text-primary mb-4" />
                  <h3 className="text-3xl md:text-4xl font-bold text-dark-custom mb-2">
                    {stat.number_value}
                  </h3>
                  <p className="text-dark-custom/80 text-sm md:text-base font-medium">{stat.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-spacing bg-gradient-to-r from-primary to-primary-hover text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">Join Us in Making a Difference</h2>
            <p className="text-lg md:text-xl mb-8 opacity-90 leading-relaxed">
              Your support can transform lives and build stronger communities. Whether through donations, volunteering, or partnerships, every contribution counts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="rounded-full shadow-lg" asChild>
                <Link to="/donate">
                  Donate Now <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-white/10 hover:bg-white/20 text-white border-white shadow-lg" asChild>
                <Link to="/contact">
                  Get Involved
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ProgramsPage;