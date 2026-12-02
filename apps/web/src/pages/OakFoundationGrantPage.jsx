import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Shield, Users, GitBranch, Heart } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import BackButton from '@/components/ui/BackButton';

const OakFoundationGrantPage = () => {
  const coreAreas = [
    { icon: Shield, title: 'Child Protection', description: 'Strengthening community-based mechanisms to prevent and respond to child abuse and neglect.' },
    { icon: Users, title: 'Community Mobilization', description: 'Engaging local leaders, parents, and youth in creating a safer environment for children.' },
    { icon: GitBranch, title: 'System Strengthening', description: 'Working with formal and informal justice systems to ensure child-friendly procedures.' },
    { icon: Heart, title: 'Psychosocial Support', description: 'Providing counseling and support services for children and families affected by violence.' },
  ];

  const timelineEvents = [
    { month: 'Jan-Mar', title: 'Baseline Assessment & Community Entry', description: 'Conducting needs assessments and establishing relationships with community leaders.' },
    { month: 'Apr-Jun', title: 'Training of Community Volunteers', description: 'Equipping volunteers with skills in child protection, case identification, and referral pathways.' },
    { month: 'Jul-Sep', title: 'Awareness Campaigns & School Programs', description: 'Launching campaigns on children\'s rights and establishing safe clubs in schools.' },
    { month: 'Oct-Dec', title: 'Case Management & System Linkages', description: 'Actively managing cases and strengthening links between community structures and formal services.' },
  ];
  
  const achievements = [
    { metric: '300+', label: 'Volunteers Trained' },
    { metric: '5,000+', label: 'People Reached via Campaigns' },
    { metric: '500+', label: 'Cases Managed & Referred' },
    { metric: '15', label: 'School Safe Clubs Established' },
  ];

  const faqs = [
    { q: 'What is the main goal of the OAK Foundation Grant project?', a: 'The primary goal is to prevent and respond to child abuse by strengthening community-based child protection systems in Dzivarasekwa.' },
    { q: 'Who are the key partners in this project?', a: 'We partner with local community leaders, schools, the Department of Social Development, and the Zimbabwe Republic Police to create a coordinated response.' },
    { q: 'How can I get involved as a community member?', a: 'We are always looking for passionate volunteers. You can also help by reporting suspected cases of abuse and participating in our awareness campaigns. Contact us to learn more.' },
    { q: 'What kind of support is offered to children?', a: 'We provide direct support including psychosocial counseling, referrals to health and legal services, and educational support to ensure children can continue their schooling in a safe environment.' },
  ];

  const galleryImages = [
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oakhero.jpg", alt: "Children playing safely" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boys2.jpg", alt: "Community meeting" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak5.jpg", alt: "Child receiving support" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak4.jpg", alt: "Volunteers during a training session" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oak1.jpg", alt: "Happy children in a group" },
  ];

  return (
    <>
      <Helmet>
        <title>OAK Foundation Grant - Dzikwa Trust</title>
        <meta name="description" content="Strengthening community-based child protection systems in partnership with the OAK Foundation." />
      </Helmet>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-cover bg-center py-32 md:py-48 text-white"
        style={{ backgroundImage: "url('https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/oakhero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <BackButton label="Back to Programs" className="text-white hover:text-white/80 hover:bg-white/10 mb-6 mx-auto" />
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            Building a Shield for Every Child
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-3xl mx-auto text-xl text-gray-300"
          >
            A Dzikwa Trust initiative, in partnership with the OAK Foundation, to strengthen community-based child protection systems.
          </motion.p>
        </div>
      </motion.section>

      {/* Project Vision */}
      <section className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-dark-color mb-6">Our Vision for Child Safety</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our mission is to create a protective environment where every child is safe from harm, abuse, and exploitation. We believe that child protection is a collective responsibility. This project empowers communities to be the first line of defense, ensuring that local structures are equipped to identify, respond to, and prevent child protection risks effectively.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                By fostering collaboration between community members and formal systems, we are building a sustainable safety net that nurtures and protects our children.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img className="rounded-lg shadow-xl" alt="A group of diverse children playing happily and safely outdoors" src="https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/ict3.jpg" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Program Areas */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-12">Core Program Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center h-full card-hover">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 flex items-center justify-center bg-primary-custom/10 rounded-full mb-4">
                      <area.icon className="w-8 h-8 text-primary-custom" />
                    </div>
                    <CardTitle className="mb-2">{area.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{area.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-12">Gallery of Impact</h2>
          <Carousel
            plugins={[Autoplay({ delay: 4000, stopOnInteraction: true })]}
            className="w-full"
            opts={{ loop: true }}
          >
            <CarouselContent>
              {galleryImages.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <CardContent className="flex aspect-square items-center justify-center p-0">
                        <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        </div>
      </section>

      {/* 2025 Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-16">2025 Project Timeline</h2>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-border-color hidden md:block"></div>
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.month}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex md:items-center mb-12 w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="hidden md:block w-1/2"></div>
                <div className="hidden md:block relative">
                  <div className="w-6 h-6 rounded-full bg-primary-custom border-4 border-white absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2"></div>
                </div>
                <div className="w-full md:w-1/2 md:px-8">
                  <Card className="card-hover">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle>{event.title}</CardTitle>
                        <span className="font-bold text-primary-custom">{event.month}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-color mb-12">Key Achievements & Metrics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {achievements.map(ach => (
                  <motion.div key={ach.label} className="text-center" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                    <p className="text-4xl md:text-5xl font-bold text-primary-custom mb-2">{ach.metric}</p>
                    <p className="text-muted-foreground text-base md:text-lg mt-1">{ach.label}</p>
                  </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-light-custom">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-lg text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
};

export default OakFoundationGrantPage;