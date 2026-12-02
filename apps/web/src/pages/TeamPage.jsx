import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const teamData = {
  board: [
    { name: "Seppo Ainamo", position: "Founder Trustee", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/seppo.jpg" },
    { name: "Marah Hativagone", position: "Chairperson", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/marah.jpg" },
    { name: "Stephen Gwasira", position: "Vice Chairperson", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Stephen.jpg" },
    { name: "Nyasha Munetsi", position: "Secretary", image: "" },
    { name: "David Chifunyise", position: "Trustee", image: "" },
    { name: "Ekenia Chifamba", position: "Trustee", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Eke.jpg"},
    { name: "Marvin Musanzika", position: "Trustee", image: "" },
  ],
  operating: [
    { name: "Oili Wuolle", position: "Dzikwa Trust Director", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/IMG_5839.jpg" },
    { name: "Priscilla Takawira", position: "Dzikwa Trust Activity Centre Manager", image: "https://i.imgur.com/6guZW72.jpg" },
    { name: "Levita Chenera", position: "Dzikwa Trust Education and Liaison Officer ", image: "https://i.imgur.com/wBhr8dn.jpg" },
    { name: "Natasha Rimura", position: "MFA Grant Project Manager", image: "" },
    { name: "Tarisai Mafuratidze", position: "Dzikwa Trust Accountant", image: "https://i.imgur.com/BHPuQWQ.jpg" },
    { name: "Ruth Makungwah", position: "Edu4Talent and E-learning Co-ordinator", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Ruth.jpg" },
    { name: "Alouis T Sagota", position: "Project Manager: Community Outreach, Child Protection Advocacy Officer Dzikwa Trust", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Ndozvandiri%20.jpg" },
    { name: "Wayne Mucheka", position: "Dzikwa Trust ICT programs Manager", image: "" },
  ],
  refosec: [
    { name: "Takawira Kindoni", position: "RefoSec Supervior", image: "" },
    { name: "Moffat Tsarara", position: "RefoSec Adminstractor", image: "" },
    { name: "Kudzai Taona", position: "Refosec Attendent", image: "" },
    { name: "Sumdan Mukono", position: "RefoSec Attendent", image: "" },
    { name: "Shenice Ngwerume", position: "RefoSec Student Attendent", image: "" },
  ],
  kitchen: [
    { name: "Anna Kindoni", position: "Team Leader", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Kindoni%20Anna.jpg" },
    { name: "Cythia Makwini", position: "Cook", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Makwini.jpg" },
    { name: "Beauty Tsabora", position: "Cook", image: "" },
    { name: "Yeukai Mudzinganyama", position: "Cook", image: "" },
    { name: "Shingirayi Wutete", position: "Assintant Team Leader", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/wutete.jpg" },
  ],
  cleaners: [
    { name: "Talent Julius", position: "Cleaner", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Talent.jpg" },
    { name: "Danai Gutu", position: "Cleaner", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/Danai.jpg" },
    { name: "Misheck Jack", position: "Grounds Keeper", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/misheck.jpg" },
    { name: "Belta Vikindku", position: "Cleaner", image: "https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/berita.jpg" },
  ],
  security: [
    { name: "Pardon Mufudza", position: "Security", image: "" },
    { name: "James Gatsi", position: "Security", image: "" },
    { name: "Ronald Ruzungunde", position: "Security", image: "" },
    { name: "Constance Makote", position: "Security", image: "" },
  ],
};

const TeamCard = ({ name, position, image }) => (
  <motion.div
    className="bg-white rounded-xl shadow-lg overflow-hidden text-center card-hover card-container"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="h-56">
      <img className="w-full h-full object-cover" src={image} alt={`Portrait of ${name}`} />
    </div>
    <div className="card-container pt-6 pb-0 px-0"> {/* Adjusted to use card-container logic but reset internal padding if needed or just use consistent spacing */}
      <h3 className="text-xl font-bold text-dark-custom card-title mb-0">{name}</h3>
      <p className="text-primary-custom font-semibold card-description mt-[14px]">{position}</p>
    </div>
  </motion.div>
);

const TeamPage = () => {
  return (
    <>
      <Helmet>
        <title>Our Team - Dzikwa Trust</title>
        <meta name="description" content="Meet the dedicated board, staff, and volunteers behind Dzikwa Trust's mission." />
      </Helmet>

      <section
        className="relative py-32 bg-cover bg-center"
        style={{ backgroundImage: "url('https://i.imgur.com/YXpHEui.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our Dedicated Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            The passionate individuals driving our mission forward every day.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-6">
            <AccordionItem value="item-1" className="bg-white rounded-xl shadow-lg border-none">
              <AccordionTrigger className="card-container text-2xl font-bold text-dark-custom">Board of Trustees</AccordionTrigger>
              <AccordionContent className="card-container pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {teamData.board.map(member => <TeamCard key={member.name} {...member} />)}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white rounded-xl shadow-lg border-none">
              <AccordionTrigger className="card-container text-2xl font-bold text-dark-custom">Operating Team</AccordionTrigger>
              <AccordionContent className="card-container pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {teamData.operating.map(member => <TeamCard key={member.name} {...member} />)}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white rounded-xl shadow-lg border-none">
              <AccordionTrigger className="card-container text-2xl font-bold text-dark-custom">Refosec Team</AccordionTrigger>
              <AccordionContent className="card-container pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {teamData.refosec.map(member => <TeamCard key={member.name} {...member} />)}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white rounded-xl shadow-lg border-none">
              <AccordionTrigger className="card-container text-2xl font-bold text-dark-custom">Kitchen Ladies</AccordionTrigger>
              <AccordionContent className="card-container pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {teamData.kitchen.map(member => <TeamCard key={member.name} {...member} />)}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white rounded-xl shadow-lg border-none">
              <AccordionTrigger className="card-container text-2xl font-bold text-dark-custom">Cleaners</AccordionTrigger>
              <AccordionContent className="card-container pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {teamData.cleaners.map(member => <TeamCard key={member.name} {...member} />)}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white rounded-xl shadow-lg border-none">
              <AccordionTrigger className="card-container text-2xl font-bold text-dark-custom">Security Team</AccordionTrigger>
              <AccordionContent className="card-container pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {teamData.security.map(member => <TeamCard key={member.name} {...member} />)}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  );
};

export default TeamPage;