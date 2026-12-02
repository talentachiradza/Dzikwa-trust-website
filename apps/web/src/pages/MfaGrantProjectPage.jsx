import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Users, Briefcase, Lightbulb, Code, ArrowRight } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import BackButton from '@/components/ui/BackButton';

const MfaGrantProjectPage = () => {

  const coreSkills = [
    { icon: Users, title: 'Digital Literacy', description: 'Master essential digital tools for communication, collaboration, and information management.' },
    { icon: Briefcase, title: 'Employability', description: 'Develop a professional portfolio, CV, and interview skills to land your dream job.' },
    { icon: Lightbulb, title: 'Entrepreneurship', description: 'Learn to identify opportunities, create business plans, and launch your own venture.' },
    { icon: Code, title: 'Coding & Web Dev', description: 'Gain foundational skills in web development to build and manage websites.' },
  ];

  const timelineEvents = [
    { month: 'Jan-Feb', title: 'Cohort 1: Applications & Onboarding', description: 'Recruitment drive, selection process, and orientation for the first group of students.' },
    { month: 'Mar-Apr', title: 'Core Skills Training', description: 'Intensive training in Digital Literacy and Employability for Cohort 1.' },
    { month: 'May', title: 'Mid-term Projects & Career Fair', description: 'Students work on real-world projects. We host a career fair with corporate partners.' },
    { month: 'Jun-Jul', title: 'Specialization Tracks', description: 'Cohort 1 chooses between Entrepreneurship and Coding tracks for advanced learning.' },
    { month: 'Aug', title: 'Cohort 2: Applications & Onboarding', description: 'Recruitment and onboarding for the second group of students begins.' },
    { month: 'Sep', title: 'Final Projects & Demo Day', description: 'Cohort 1 presents their final projects to a panel of judges and potential investors.' },
    { month: 'Oct-Nov', title: 'Internships & Job Placement', description: 'Facilitating internships and job placements for Cohort 1 graduates. Core training for Cohort 2.' },
    { month: 'Dec', title: 'Graduation & Year-End Review', description: 'Graduation ceremony for Cohort 1 and program review for the year.' },
  ];

  const weeklySchedule = [
    { day: 'Monday', activity: 'Digital Literacy & Collaboration Tools' },
    { day: 'Tuesday', activity: 'Employability: CV & Portfolio Workshop' },
    { day: 'Wednesday', activity: 'Guest Speaker: Industry Expert Talk' },
    { day: 'Thursday', activity: 'Specialization Track (Coding/Entrepreneurship)' },
    { day: 'Friday', activity: 'Project Work & Mentorship Session' },
  ];

  const goals = [
    { metric: '85%', label: 'Graduate Employment Rate' },
    { metric: '20+', label: 'New Startups Launched' },
    { metric: '500+', label: 'Youth Trained Annually' },
    { metric: '40+', label: 'Corporate Partnerships' },
  ];

  const achievements = [
    { metric: '78%', label: 'Graduates Employed within 6 months' },
    { metric: '15', label: 'Startups created by alumni' },
    { metric: '420', label: 'Youth completed training in 2024' },
    { metric: '32', label: 'Active Corporate Partners' },
  ];

  const faqs = [
    { q: 'Who is eligible for this program?', a: 'The program is open to motivated Zimbabwean youth aged 18-30 who have a passion for technology and entrepreneurship and have completed their O-levels.' },
    { q: 'Is there a fee to participate?', a: 'Thanks to the generous support from the Ministry for Foreign Affairs of Finland (MFA) and our partners, the program is completely free for selected participants.' },
    { q: 'What is the duration of the program?', a: 'Each cohort runs for approximately 9 months, including core training, specialization, project work, and internship placement support.' },
    { q: 'Do I need my own laptop?', a: 'While having your own laptop is beneficial, we have a limited number of devices available for use at our center for participants who do not have one.' },
  ];

  const galleryImages = [
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/mfa.jpg", alt: "Students in a workshop" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/mfa2.jpg", alt: "Collaborative session" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/career2.jpg", alt: "Presentation day" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/career1.jpg", alt: "Team building activity" },
    { src: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/career%20guidance144.jpg", alt: "Mentorship moment" },
  ];

  return (
    <>
      <Helmet>
        <title>MFA Grant Project - Dzikwa Trust</title>
        <meta name="description" content="Unlocking potential through digital skills and entrepreneurship for Zimbabwean youth, supported by the Ministry for Foreign Affairs of Finland." />
      </Helmet>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-cover bg-center py-32 md:py-48 text-white"
        style={{ backgroundImage: "url('https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/maf3.jpg')" }}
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
            Unlocking Potential Through Digital Skills & Entrepreneurship
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-3xl mx-auto text-xl text-gray-300"
          >
            An initiative by Dzikwa Trust, proudly supported by the Ministry for Foreign Affairs of Finland, empowering the next generation of Zimbabwean leaders.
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
              <h2 className="text-3xl md:text-4xl font-bold text-dark-color mb-4">Our Project Vision</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Our mission is to bridge the digital divide and empower Zimbabwean youth with the critical skills needed to thrive in the 21st-century economy. We provide hands-on training, mentorship, and career opportunities to foster innovation, create jobs, and build a prosperous future for Zimbabwe.
              </p>
              <p className="text-lg text-muted-foreground">
                By focusing on practical, in-demand skills, we aim to create a new generation of entrepreneurs, tech professionals, and community leaders who can drive sustainable development.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img className="rounded-lg shadow-xl" alt="Students collaborating on a laptop in a modern classroom" src="https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/ict3.jpg" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Skills */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-12">Four Pillars of Success</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreSkills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center h-full card-hover">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 flex items-center justify-center bg-primary-custom/10 rounded-full mb-4">
                      <skill.icon className="w-8 h-8 text-primary-custom" />
                    </div>
                    <CardTitle className="mb-2">{skill.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{skill.description}</p>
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
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-16">2025 Program Timeline</h2>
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

      {/* Weekly Schedule */}
      <section className="py-20 bg-light-custom">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-12">A Typical Week in the Program</h2>
          <Card>
            <CardContent className="p-6">
              <ul className="divide-y divide-border-color">
                {weeklySchedule.map((item, index) => (
                  <motion.li
                    key={item.day}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between py-4"
                  >
                    <span className="font-bold text-primary-custom w-28">{item.day}</span>
                    <span className="text-muted-foreground text-right">{item.activity}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Goals & Achievements */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-dark-color mb-8">Our 2025 Goals</h3>
              <div className="grid grid-cols-2 gap-8">
                {goals.map(goal => (
                  <motion.div key={goal.label} className="text-center" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                    <p className="text-4xl font-bold text-primary-custom mb-2">{goal.metric}</p>
                    <p className="text-muted-foreground mt-1">{goal.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-dark-color mb-8">2024 Achievements</h3>
              <div className="grid grid-cols-2 gap-8">
                {achievements.map(ach => (
                  <motion.div key={ach.label} className="text-center" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
                    <p className="text-4xl font-bold text-dark-color mb-2">{ach.metric}</p>
                    <p className="text-muted-foreground mt-1">{ach.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification */}
      <section className="py-20 bg-light-custom">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-color mb-4">Certification & Recognition</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Upon successful completion, all graduates receive a Dzikwa Trust Certificate of Achievement, co-signed by our key partners. This certificate is a testament to their newfound skills and readiness for the professional world.
            </p>
            <img className="mx-auto h-auto w-full max-w-md" alt="Sample certificate of achievement" src="https://images.unsplash.com/photo-1589330694653-ded6df03f754" />
          </motion.div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-color text-center mb-12">Get Involved</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {['Students', 'Corporate Partners', 'Donors', 'Training Providers'].map((role, index) => (
              <motion.div key={role} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                <Card className="h-full card-hover">
                  <CardHeader>
                    <CardTitle className="mb-2">{role}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {
                        {
                          'Students': 'Ready to launch your career? Apply for our next cohort.',
                          'Corporate Partners': 'Invest in talent. Partner with us for internships, mentorship, or sponsorship.',
                          'Donors': 'Your contribution, big or small, directly supports a student\'s journey.',
                          'Training Providers': 'Have expertise to share? Join us as a guest lecturer or workshop facilitator.'
                        }[role]
                      }
                    </p>
                    <Link to="/contact">
                      <Button variant="outline" className="w-full">Learn More <ArrowRight className="w-4 h-4 ml-2" /></Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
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

export default MfaGrantProjectPage;