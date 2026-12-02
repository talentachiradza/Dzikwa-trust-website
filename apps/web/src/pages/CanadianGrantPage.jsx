import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Users, HeartHandshake as Handshake, MessageCircle, Heart } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import BackButton from '@/components/ui/BackButton';

const CanadianGrantPage = () => {
  const coreAreas = [
    { icon: Users, title: 'Mentorship Circles', description: 'Small group mentorship for boys to discuss gender roles, respect, and positive masculinity.' },
    { icon: Handshake, title: 'Community Action Projects', description: 'Youth-led projects to promote gender equality within their schools and communities.' },
    { icon: MessageCircle, title: 'Advocacy & Dialogue', description: 'Creating platforms for boys and young men to become advocates for gender justice.' },
    { icon: Heart, title: 'Partnerships with Girls\' Groups', description: 'Collaborative activities with girls\' empowerment clubs to foster mutual understanding and respect.' },
  ];

  const timelineEvents = [
    { month: 'Jan-Mar', title: 'Program Design & Partner Engagement', description: 'Collaborating with local schools and youth groups to tailor the program curriculum.' },
    { month: 'Apr-Jun', title: 'Recruitment & Mentor Training', description: 'Identifying participants and training male mentors on facilitation and gender-transformative approaches.' },
    { month: 'Jul-Sep', title: 'Launch of Mentorship Circles', description: 'Initiating weekly mentorship sessions across partner schools and community centers.' },
    { month: 'Oct-Dec', title: 'Community Action Project Showcase', description: 'Showcasing youth-led projects and sharing lessons learned with the wider community.' },
  ];
  
  const achievements = [
    { metric: '150+', label: 'Boys & Young Men Engaged' },
    { metric: '20+', label: 'Male Mentors Trained' },
    { metric: '10', label: 'Community Projects Launched' },
    { metric: '5', label: 'Joint Workshops with Girls\' Clubs' },
  ];

  const faqs = [
    { q: 'Why does this program focus on boys and young men?', a: 'Engaging boys and men is critical to achieving gender equality. By helping them understand and challenge harmful gender norms, they can become powerful allies in creating a more just and equitable society for everyone.' },
    { q: 'What age group does this program target?', a: 'The program primarily targets adolescent boys and young men aged 14-22, a crucial stage for the formation of attitudes and behaviors.' },
    { q: 'How does this program collaborate with girls and women?', a: 'Collaboration is key. We work closely with girls\' empowerment programs to ensure our work is complementary and fosters mutual respect. Joint activities are a core component of our strategy.' },
    { q: 'How can I support this initiative?', a: 'You can support us by becoming a mentor, providing resources for community projects, or donating to help us expand the program. Contact us to learn more.' },
  ];

  const galleryImages = [
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boysone.jpg", alt: "Diverse group of young men in a workshop" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boys3.jpg", alt: "Mentorship session in progress" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boys4.jpg", alt: "Youth collaborating on a community project" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boys2.jpg", alt: "Boys and girls working together" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boys5.jpg", alt: "Advocacy presentation" },
  ];

  return (
    <>
      <Helmet>
        <title>Boys for Gender Equality - Dzikwa Trust</title>
        <meta name="description" content="Engaging boys and young men as partners in achieving gender equality, supported by the Canadian Embassy." />
      </Helmet>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-cover bg-center py-32 md:py-48 text-white"
        style={{ backgroundImage: "url('https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boys7.jpg')" }}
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
            Boys for Gender Equality
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-3xl mx-auto text-xl text-gray-300"
          >
            A forward-thinking initiative by Dzikwa Trust, with support from the Canadian Embassy, to engage boys and young men as allies for gender justice.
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
              <h2 className="text-3xl md:text-4xl font-bold text-dark-color mb-4">Our Vision for Equality</h2>
              <p className="text-lg text-muted-foreground mb-4">
                We envision a future where boys and men are active partners in creating a gender-equal world. Our mission is to challenge traditional norms of masculinity and foster a culture of respect, empathy, and shared responsibility. We empower young men to become leaders and advocates against gender-based violence and discrimination.
              </p>
              <p className="text-lg text-muted-foreground">
                By transforming attitudes and behaviors, we are not only improving the lives of girls and women but also freeing boys from the constraints of harmful stereotypes.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img className="rounded-lg shadow-xl" alt="A diverse group of teenage boys and girls collaborating on a project" src="https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/boy1.jpg" />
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
                    <p className="text-muted-foreground">{area.description}</p>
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
                      <p className="text-muted-foreground">{event.description}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold text-dark-color mb-12">Program Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {achievements.map(ach => (
                  <motion.div key={ach.label} className="text-center" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                    <p className="text-4xl md:text-5xl font-bold text-primary-custom mb-2">{ach.metric}</p>
                    <p className="text-muted-foreground mt-1 text-base md:text-lg">{ach.label}</p>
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
                <AccordionContent className="text-base text-muted-foreground">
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

export default CanadianGrantPage;