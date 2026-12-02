import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import BackButton from '@/components/ui/BackButton';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { BookOpen, Users, Heart, PlayCircle, Star, Briefcase, TrendingUp, ArrowLeft } from 'lucide-react';
import CountUpModule from 'react-countup';
// react-countup is a CommonJS package: in the production build its default export can arrive
// wrapped in an object, which crashed this page (React error #130). Unwrap it safely.
const CountUp = CountUpModule?.default ?? CountUpModule;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// ✅ FIX: Register ALL controllers properly
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const EducationProgramLayout = ({ program }) => {
  const [lightbox, setLightbox] = useState({ isOpen: false, content: null });

  const normalizedSlug =
    program.slug?.toLowerCase().replace(/[_ ]/g, "-").trim() ?? "";

  const getInitialChartView = () => {
    switch (normalizedSlug) {
      case 'primary-education':
      case 'primary':
        return 'grade7';
      case 'secondary-education':
        return 'olevel';
      case 'ict-training':
        return 'icdl';
      case 'remedial-e-learning':
        return 'elearning';
      case 'tertiary-education':
      case 'higher-education':
        return 'graduates';
      default:
        return 'beneficiaries';
    }
  };

  const [chartView, setChartView] = useState(getInitialChartView());

  const openLightbox = (content) => setLightbox({ isOpen: true, content });
  const closeLightbox = () => setLightbox({ isOpen: false, content: null });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top' } },
  };

  // ✅ Chart Data
  const beneficiariesData = {
    labels: ['2003','2004','2005','2006','2007','2008','2009','2010','2011','2012','2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024'],
    datasets: [
      {
        label: 'Number of Children Supported',
        data: [90,120,125,318,370,378,422,374,392,392,403,392,388,378,403,378,368,383,348,370,340,308],
        backgroundColor: 'rgb(0, 77, 77)',
        borderColor: 'rgb(0, 77, 77)',
        borderWidth: 2,
        type: 'line'
      },
      {
        label: "Girls' Share",
        data: [45,77,80,207,228,232,282,237,240,245,265,248,253,253,267,253,255,255,227,240,222,208],
        backgroundColor: 'rgb(0, 172, 193)',
        borderColor: 'rgb(0, 172, 193)',
        borderWidth: 2,
        type: 'line'
      },
    ]
  };

  const grade7ResultsData = {
    labels: ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
    datasets: [
      {
        label: 'Dzikwa Trust Pass Rate (%)',
        data: [71,58,74,55,91,100,100,100,91.67,89],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'transparent',
        borderWidth: 3,
        type: 'line',
        tension: 0.4,
        pointRadius: 5
      },
      {
        label: 'National Pass Rate (%)',
        data: [43,45,52,47,37,41,40,46,49.01,48.49],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'transparent',
        borderWidth: 3,
        type: 'line',
        tension: 0.4,
        pointRadius: 5
      },
    ]
  };

  const oLevelResultsData = {
    labels: ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
    datasets: [
      { 
        label: 'National Pass Rate (%)', 
        data: [31,28,32,32,24,26,29,29,33,35], 
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'transparent',
        borderWidth: 3, 
        type: 'line',
        tension: 0.4,
        pointRadius: 5
      },
      { 
        label: 'Dzikwa Trust Pass Rate (%)', 
        data: [71,70,69,46,56,72,59,63,64,83], 
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'transparent',
        borderWidth: 3, 
        type: 'line',
        tension: 0.4,
        pointRadius: 5
      },
    ]
  };

  const aLevelResultsData = {
    labels: ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
    datasets: [
      { 
        label: 'National Pass Rate (%)', 
        data: [84,82,81,85,81,84,88,94.60,94.58,95.75], 
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'transparent',
        borderWidth: 3, 
        type: 'line',
        tension: 0.4,
        pointRadius: 5
      },
      { 
        label: 'Dzikwa Trust Pass Rate (%)', 
        data: [85,94,95,85,89,91,87,97,100,100], 
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'transparent',
        borderWidth: 3, 
        type: 'line',
        tension: 0.4,
        pointRadius: 5
      },
    ]
  };

  const icdlResultsData = {
    labels: ['Index Editing', 'Digital Marketing', 'Computing', 'Computer and Online Essentials', 'Documents', 'Presentations', 'Spreadsheets', 'Project Planning', 'Information Literacy', 'Data Analytics', 'AI', 'Robotics', 'Coding Principles', 'Cyber Security', 'IT Security'],
    datasets: [{
      label: 'ICDL Pass Rate 2021-2025 (%)',
      data: [100, 100, 100, 92, 79, 89, 90, 100, 93, 33, 82, 100, 71, 67, 100],
      borderColor: 'rgb(0, 119, 182)',
      backgroundColor: 'transparent',
      borderWidth: 3,
      type: 'line',
      tension: 0.4,
      pointRadius: 5,
      pointBackgroundColor: 'rgb(0, 119, 182)',
      pointBorderColor: '#fff',
      pointBorderWidth: 2
    }]
  };

  const eLearningData = {
    labels: [
      "Grade 4", "Grade 5", "Grade 6", "Grade 7",
      "Form 1", "Form 2", "Form 3", "Form 4", "Form 5", "Form 6"
    ],
    datasets: [
      {
        label: "Akello Smart Learning",
        data: [30, 23, 18, 15, 25, 23, 0, 0, 0, 0],
        borderColor: "blue",
        backgroundColor: "transparent",
        borderWidth: 2,
        type: "line",
        tension: 0.3,
        pointRadius: 4
      },
      {
        label: "Learning Passport",
        data: [0, 0, 0, 15, 25, 23, 34, 34, 19, 6],
        borderColor: "green",
        backgroundColor: "transparent",
        borderWidth: 2,
        type: "line",
        tension: 0.3,
        pointRadius: 4
      },
      {
        label: "Learners Tab",
        data: [0, 0, 0, 0, 0, 0, 34, 34, 19, 6],
        borderColor: "orange",
        backgroundColor: "transparent",
        borderWidth: 2,
        type: "line",
        tension: 0.3,
        pointRadius: 4
      }
    ]
  };

  const tertiaryGraduatesData = {
    labels: ['PhD', 'Masters', 'Undergrad', 'Academic Courses', 'Vocational', 'Finished 2025'],
    datasets: [
      {
        label: 'Female Graduates',
        data: [0, 9, 41, 11, 36, 1],
        borderColor: 'rgb(236, 72, 153)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        type: 'line',
        tension: 0.3,
        pointRadius: 5
      },
      {
        label: 'Male Graduates',
        data: [1, 10, 35, 9, 20, 3],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        type: 'line',
        tension: 0.3,
        pointRadius: 5
      }
    ]
  };

  const tertiaryAbroadData = {
    labels: ['South Africa', 'Algeria', 'China', 'Turkey', 'India', 'Russia', 'USA', 'Indonesia', 'Zambia'],
    datasets: [
      {
        label: 'Girls Graduated',
        data: [5, 3, 5, 0, 0, 0, 0, 0, 0],
        borderColor: 'rgb(236, 72, 153)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        type: 'line',
        tension: 0.3,
        pointRadius: 5
      },
      {
        label: 'Boys Graduated',
        data: [5, 1, 2, 1, 0, 1, 0, 1, 0],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        type: 'line',
        tension: 0.3,
        pointRadius: 5
      },
      {
        label: 'Girls Currently Studying',
        data: [0, 0, 1, 0, 1, 0, 1, 0, 1],
        borderColor: 'rgb(167, 139, 250)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        type: 'line',
        tension: 0.3,
        pointRadius: 5,
        borderDash: [5, 5]
      },
      {
        label: 'Boys Currently Studying',
        data: [2, 0, 0, 0, 11, 1, 0, 1, 0],
        borderColor: 'rgb(34, 211, 238)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        type: 'line',
        tension: 0.3,
        pointRadius: 5,
        borderDash: [5, 5]
      }
    ]
  };

  // ✅ Component rendering charts based on slug
  const renderCharts = () => {
    switch (normalizedSlug) {
      case 'primary-education':
      case 'primary':
        return (
          <>
            <div className="flex justify-center gap-2 mb-4">
              <Button onClick={() => setChartView('grade7')} variant={chartView === 'grade7' ? 'default' : 'outline'}>Grade 7 Results</Button>
              <Button onClick={() => setChartView('beneficiaries')} variant={chartView === 'beneficiaries' ? 'default' : 'outline'}>Beneficiaries</Button>
            </div>
            <div className="h-80">
              {chartView === 'grade7'
                ? <Bar options={chartOptions} data={grade7ResultsData} />
                : <Bar options={chartOptions} data={beneficiariesData} />}
            </div>
          </>
        );

      case 'secondary-education':
        return (
          <>
            <div className="flex justify-center gap-2 mb-4">
              <Button onClick={() => setChartView('olevel')} variant={chartView === 'olevel' ? 'default' : 'outline'}>O-Level</Button>
              <Button onClick={() => setChartView('alevel')} variant={chartView === 'alevel' ? 'default' : 'outline'}>A-Level</Button>
            </div>
            <div className="h-80">
              {chartView === 'olevel'
                ? <Bar options={chartOptions} data={oLevelResultsData} />
                : <Bar options={chartOptions} data={aLevelResultsData} />}
            </div>
          </>
        );

      case 'ict-training':
        return (
          <>
            <div className="flex justify-center gap-2 mb-4">
              <Button onClick={() => setChartView('icdl')} variant={chartView === 'icdl' ? 'default' : 'outline'}>ICDL</Button>
              <Button onClick={() => setChartView('beneficiaries')} variant={chartView === 'beneficiaries' ? 'default' : 'outline'}>Beneficiaries</Button>
            </div>
            <div className="h-80">
              {chartView === 'icdl'
                ? <Bar options={chartOptions} data={icdlResultsData} />
                : <Bar options={chartOptions} data={beneficiariesData} />}
            </div>
          </>
        );

      case 'remedial-e-learning':
        return (
          <>
            <div className="flex justify-center gap-2 mb-4">
              <Button onClick={() => setChartView('elearning')} variant={chartView === 'elearning' ? 'default' : 'outline'}>E-Learning</Button>
              <Button onClick={() => setChartView('beneficiaries')} variant={chartView === 'beneficiaries' ? 'default' : 'outline'}>Beneficiaries</Button>
            </div>
            <div className="h-80">
              {chartView === 'elearning'
                ? <Bar options={chartOptions} data={eLearningData} />
                : <Bar options={chartOptions} data={beneficiariesData} />}
            </div>
          </>
        );

      case 'tertiary-education':
      case 'higher-education':
        return (
          <>
            <div className="flex justify-center gap-2 mb-4">
              <Button onClick={() => setChartView('graduates')} variant={chartView === 'graduates' ? 'default' : 'outline'}>Graduates by Type</Button>
              <Button onClick={() => setChartView('abroad')} variant={chartView === 'abroad' ? 'default' : 'outline'}>Students Abroad</Button>
            </div>
            <div className="h-80">
              {chartView === 'graduates'
                ? <Bar options={chartOptions} data={tertiaryGraduatesData} />
                : <Bar options={chartOptions} data={tertiaryAbroadData} />}
            </div>
          </>
        );

      default:
        return (
          <div className="h-80">
            <Bar options={chartOptions} data={beneficiariesData} />
          </div>
        );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 }},
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const edu4TalentPrograms = [
    {
      slug: 'career-guidance',
      title: 'Career Guidance & Mentoring',
      icon: Users,
      description: 'Professional mentoring and career counseling to help students navigate their future paths, identify strengths, and prepare for the job market.',
    },
    {
      slug: 'entrepreneurship-skills',
      title: 'Employability & Entrepreneurship',
      icon: Briefcase,
      description: 'Hands-on training in job readiness, business planning, financial literacy, and marketing to foster innovation and self-reliance.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>{`${program.title} - Dzikwa Trust`}</title>
        <meta name="description" content={program.description} />
      </Helmet>

      <motion.div initial="hidden" animate="visible" variants={containerVariants}>

        <motion.section className="bg-primary text-white py-20 relative" variants={itemVariants}>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <BackButton label="Back to Programs" className="text-white hover:text-white/80 hover:bg-white/10 mb-4" />
            <h1 className="text-5xl font-bold mb-4">{program.title}</h1>
            <p className="text-xl">{program.description}</p>
          </div>
        </motion.section>

        <motion.section className="py-20" variants={itemVariants}>
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6">
            <div>
              <h2 className="text-3xl font-bold mb-6">About the Program</h2>
              <p className="text-lg opacity-80">{program.details}</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-2xl">
              {renderCharts()}
            </div>
          </div>
        </motion.section>
        
        {program.slug === 'higher-education' && (
          <motion.section className="py-20 bg-light-custom" variants={itemVariants}>
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-dark-custom inline-flex items-center gap-3">
                  <TrendingUp className="w-10 h-10 text-primary-custom" />
                  Edu4Talent Initiative
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
                  Beyond academics, we equip our students with the professional skills and guidance needed to succeed in their careers through our Edu4Talent program.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {edu4TalentPrograms.map((p, index) => (
                  <motion.div
                    key={p.slug}
                    variants={itemVariants}
                    className="h-full"
                  >
                    <Card className="h-full flex flex-col card-hover">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                           <div className="w-16 h-16 bg-primary-custom/10 rounded-full flex items-center justify-center">
                             <p.icon className="w-8 h-8 text-primary-custom" />
                           </div>
                           <CardTitle className="text-2xl">{p.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <p className="text-muted-foreground">{p.description}</p>
                      </CardContent>
                      <div className="p-6 pt-0 mt-auto">
                        <Link to={`/programs/${p.slug}`}>
                          <Button className="w-full">
                            Learn More <ArrowLeft className="w-4 h-4 ml-2 transform rotate-180" />
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {Array.isArray(program.gallery) && program.gallery.length > 0 && (
          <motion.section className="bg-white py-20" variants={itemVariants}>
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-3xl font-bold mb-12 text-center">Program in Action</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {program.gallery.map((item, index) => (
                  <motion.div
                    key={index}
                    className={`relative rounded-xl shadow-lg overflow-hidden group cursor-pointer ${index === 0 ? 'col-span-2 row-span-2' : ''}`}
                    onClick={() => item.type === 'video' ? openLightbox({ type: 'video', src: item.src }) : openLightbox(item)}
                    variants={itemVariants}
                  >
                    <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                    {item.type === 'video' && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <PlayCircle className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        <motion.section className="bg-primary-hover py-20 text-white" variants={itemVariants}>
          <div className="text-center px-6">
            <h2 className="text-3xl font-bold mb-4">Support Our Mission</h2>
            <div className="flex justify-center gap-4">
              <Link to="/donate">
                <Button size="lg" className="bg-white text-primary-hover rounded-full px-8 py-4">
                  Donate Now <Heart className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-primary rounded-full px-8 py-4">
                  Get Involved <Users className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.section>

      </motion.div>

      {lightbox.isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <motion.div className="relative max-w-4xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            {lightbox.content.type === 'video' ? (
              <div className="aspect-video">
                <iframe
                  src={lightbox.content.src.replace("watch?v=", "embed/")}
                  className="w-full h-full rounded-lg"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <img src={lightbox.content.src} alt="" className="w-full h-auto max-h-[90vh] rounded-lg object-contain" />
            )}
            <Button variant="secondary" className="absolute top-2 right-2 text-white" onClick={closeLightbox}>
              Close
            </Button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default EducationProgramLayout;