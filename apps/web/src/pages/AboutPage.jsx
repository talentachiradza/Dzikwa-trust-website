import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { 
  Users, 
  Target, 
  Award, 
  Heart, 
  Calendar, 
  CheckCircle,
  Globe,
  BookOpen,
  Smile
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { partners } from '@/data/sponsorLogos';

const AboutPage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const timelineEvents = [
    {
      year: "1993",
      title: "How it All Began",
      description: "The story of Dzikwa Trust began in January 1993 as a private initiative when Seppo started  paying school fees for one 8-year-old boy. This boy lived and went to school in Dzivarasekwa 20  km West of the capital city Harare. Soon all the township schools started proposing new cases  for Seppo. By 1996, Seppo supported 18 underprivileged children in Dzivarasekwa."
    },
    {
      year: "2002",
      title: "Establishing Dzikwa Trust Fund",
      description: "With encouraging support from friends and relatives, Seppo and Oili increased the number of  children year after year. With time and children numbers growing, they realized that the  activities need a proper structure for governance. In 2002, Dzikwa Trust was established as a  charitable educational trust in Zimbabwe"
    },
    {
      year: "2006",
      title: "Rapid growth of the number of children",
      description: "In January 2006, an Executive Vice-President of Nokia invited Oili and Seppo for lunch. He strongly  advised against building a center for 125 children only. As result, and based on the grave need in  Dzivarasekwa, the number of children was increased to 400, and for a short while in 2008, even to  560 orphaned children. The Finnish society got busy applying major grants for the purpose of  building the center. The society finally qualified for Finnish Government NGO support and was  awarded a special grant to build the Kitchen/ Dining hall at the Center. "
    },
        {
      year: "2007-2012",
      title: "Building this Activity Centre",
      description: "The fourth stage, 2007-2012 was a period of building this Activity Centre for the orphaned  children. Dzikwa Trust was able to secure corporate social responsibility support from Old Mutual  who gave us a senior building expert to be the Project Manager."
    },
    {
      year: "2019",
      title: "Digital Learning",
      description: "Dzikwa Trust uses digital learning platforms like Learning Passport and Akello Smart Learning to supplement remedial and secondary education, especially after the COVID-19 pandemic highlighted the need for e-learning."
    },
    {
      year: "2020",
      title: "Edu4Talent Initiative",
      description: "Currently, new efforts are being taken to secure more corporate support in Zimbabwe. Dzikwa  Trust is promoting Edu4Talent initiative, whereby we seek to match corporate sector needs for  future human resources with talented Dzikwa students, to make specific individual Sponsorship  Agreements for higher education. Currently Dzikwa Trust has 10 such arrangements in place with  Sponsors outside Zimbabwe."
    },
    {
      year: "2021",
      title: "Program Expansion",
      description: "Dzikwa Trust's program expansion focuses on strengthening community infrastructure, particularly through its new Community Outreach & Skills Training Building opened in 2021."
    },
  ];

  const coreValues = [
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: "Compassion",
      description: "We serve with empathy and kindness, ensuring every child feels valued and loved."
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      title: "Integrity",
      description: "We operate with transparency and accountability in all our resource management."
    },
    {
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: "Empowerment",
      description: "We believe in giving children the tools and education to build their own futures."
    },
    {
      icon: <Globe className="w-8 h-8 text-purple-500" />,
      title: "Sustainability",
      description: "Our programs are designed to have lasting impact on both the community and environment."
    }
  ];

  const teamMembers = [
    {
      name: "Seppo Ainamo",
      role: "Founder Trustee",
      image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/seppo.jpg"
    },
    {
      name: "Oili Wuolle",
      role: "Dzikwa Trust Director",
      image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/IMG_5839.jpg"
    },
    {
      name: "Priscilla Takawira",
      role: "Dzikwa Trust Activity Centre Manager",
      image: "https://i.imgur.com/6guZW72.jpg"
    },
    {
      name: "Alouis T Sagota",
      role: "Project Manager: Community Outreach, Child Protection Advocacy Officer Dzikwa Trust",
      image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Ndozvandiri%20.jpg"
    },
    {
      name: "Ruth Makungwa",
      role: "Acting Dzikwa Trust Education and Liaison Officer ",
      image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Ruth.jpg"
    },
    {
      name: "Tarisai Mafuratidze",
      role: "Dzikwa Trust Accountant",
      image: "https://i.imgur.com/BHPuQWQ.jpg"
    },
    {
      name: "Ruth Makungwah",
      role: "Edu4Talent and E-learning Co-ordinator",
      image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Ruth.jpg"
    },
  ];

  return (
    <div className="bg-background min-h-screen font-sans">
      <Helmet>
        <title>About Us - Dzikwa Trust</title>
        <meta name="description" content="Learn about Dzikwa Trust's history, mission, values, and the dedicated team empowering vulnerable children in Zimbabwe since 1993." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/DJI_20250918124937_0150_D%20(1).jpg" 
            alt="About Dzikwa Trust" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Empowering Children,<br/> Transforming Lives.
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light">
              Since 1993, we have been dedicated to providing holistic support to vulnerable children in Dzivarasekwa, Zimbabwe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-8">
                <Link to="/donate">Make an Impact</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black font-semibold px-8 bg-transparent">
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Dzikwa Trust is a community-based non-governmental organization that began as a grassroots initiative. We believe that every child deserves the opportunity to learn, grow, and dream, regardless of their background.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our holistic approach goes beyond tuition fees. We address the root causes of vulnerability by providing food security, healthcare, and psychosocial support, ensuring that our beneficiaries are ready to learn and succeed.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary/5 card-container rounded-xl border border-primary/10">
                  <div className="card-icon-wrapper-horizontal">
                    <Target className="w-10 h-10 text-primary" />
                    <h3 className="text-xl font-bold text-gray-900 mb-0">Our Mission</h3>
                  </div>
                  <p className="text-sm text-gray-600 card-description">
                    To empower orphans and vulnerable children through education, healthcare, and social support to become self-reliant citizens.
                  </p>
                </div>
                <div className="bg-secondary/5 card-container rounded-xl border border-secondary/10">
                  <div className="card-icon-wrapper-horizontal">
                    <BookOpen className="w-10 h-10 text-secondary" />
                    <h3 className="text-xl font-bold text-gray-900 mb-0">Our Vision</h3>
                  </div>
                  <p className="text-sm text-gray-600 card-description">
                    A society where every vulnerable child has access to quality education and the opportunity to build a sustainable future.
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl blur-xl" />
              <img 
                src="https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/child.jpg" 
                alt="Children learning" 
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[600px]"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <Award className="w-12 h-12 text-accent-color" />
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Excellence in Care</h4>
                    <p className="text-sm text-gray-600">Over 30 years of dedicated service to the community.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These principles guide every decision we make and every action we take in service of our community.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white card-container rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group"
              >
                <div className="card-icon-wrapper-vertical">
                    <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    {value.icon}
                    </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 card-title text-center">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed card-description text-center">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to a comprehensive support system for hundreds of children.
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 hidden md:block" />
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="flex-1 w-full md:w-auto">
                    <div className="bg-white card-container rounded-xl shadow-md border border-gray-100 hover:border-primary/30 transition-colors relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        <span className="font-bold text-primary text-lg">{event.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3> {/* Ensured mb-2 */}
                      <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                  
                  {/* Dot on Timeline */}
                  <div className="relative z-10 hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-primary border-4 border-white shadow-md flex-shrink-0">
                  </div>
                  
                  <div className="flex-1 hidden md:block" /> {/* Spacer */}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals working tirelessly to support our beneficiaries.
            </p>
          </div>

          <div className="w-full max-w-5xl mx-auto px-4">
             <Carousel
               opts={{
                 align: "start",
                 loop: true,
               }}
               plugins={[
                 Autoplay({
                   delay: 5000,
                 }),
               ]}
               className="w-full"
             >
               <CarouselContent>
                 {teamMembers.map((member, index) => (
                   <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-6">
                     <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all h-full"
                      >
                        <div className="h-64 overflow-hidden">
                          <img 
                            src={member.image} 
                            alt={member.name} 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="card-container text-center">
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3> {/* Added mb-1 */}
                          <p className="text-primary font-medium mb-4">{member.role}</p>
                        </div>
                      </motion.div>
                   </CarouselItem>
                 ))}
               </CarouselContent>
               <CarouselPrevious className="hidden md:flex" />
               <CarouselNext className="hidden md:flex" />
             </Carousel>
          </div>
          
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              <Link to="/team">View Full Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Our Partners & Supporters</h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {partners.map((partner, index) => (
                <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <div className="p-2">
                    <Card className="border-none shadow-none bg-gray-50">
                      <CardContent className="flex aspect-square items-center justify-center p-6">
                        <a 
                          href={partner.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-full h-full flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100"
                        >
                          <img 
                            src={partner.logo} 
                            alt={partner.name} 
                            className="max-w-full max-h-full object-contain"
                          />
                        </a>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Join Us in Making a Difference</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Your support can help us continue our mission of empowering vulnerable children and building sustainable communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-white text-primary hover:bg-gray-100 font-bold px-8"
            >
              <Link to="/donate">Donate Now</Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline" 
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;