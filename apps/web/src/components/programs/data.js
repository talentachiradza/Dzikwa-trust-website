import { GraduationCap, Heart, Users, TreePine, Award, HeartHandshake, BookOpen, Monitor, Stethoscope, Music, Briefcase, Sprout, Medal, Paintbrush, Beef, Megaphone, Apple } from 'lucide-react';

export const programsData = [
  {
    id: 'education',
    slug: 'education',
    title: 'Education',
    subtitle: 'Empowering Minds, Shaping Futures',
    icon: GraduationCap,
    description: 'Comprehensive educational support from primary to higher education levels.',
    longDescription: 'Our education program is the cornerstone of Dzikwa Trust. We provide holistic support that goes beyond tuition fees, ensuring every child has the resources, mentorship, and environment they need to thrive academically.',
    color: 'bg-blue-100 text-blue-600 border-blue-200',
    heroImage: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu2.jpg',
    stats: {
      beneficiaries: 308
    },
    subPrograms: [
      {
        slug: 'primary-education',
        title: 'Primary Education',
        icon: 'BookOpen',
        layout: 'DefaultProgramLayout',
        description: 'Supporting children aged 6-13 with quality primary education, school supplies, and learning materials.',
        details: 'About half of the 400 beneficiaries attended primary school. They cover children aged 6 to 13 in Grade 1 to 7. Children start five subjects: English, Native language Shona, Mathematics, Heritage studies, Agriculture. Our primary education program ensures every child has access to quality learning materials, uniforms, and nutritious meals. We maintain small class sizes with dedicated teachers who provide personalized attention. Regular assessments and parent-teacher meetings ensure students stay on track.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/primary%20kids2.jpg', alt: 'Primary school students in classroom' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/E-learning1.jpg', alt: 'E-learning session with tablets' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu2.jpg', alt: 'Students studying together' }
        ],
        stats: {
          beneficiaries: 154,
          budget: {
            'School Fees': 40,
            'Learning Materials': 30,
            'Uniforms': 20,
            'Nutrition': 10
          }
        }
      },
      {
        slug: 'secondary-education',
        title: 'Secondary Education',
        icon: 'GraduationCap',
        layout: 'DefaultProgramLayout',
        description: 'Helping students complete their secondary education with scholarships and academic support.',
        details: 'Children who pass their primary school exams with acceptable marks will go for their O-Level studies in Form 1 to Form 4. Our secondary education program provides comprehensive support including tuition fees, textbooks, school uniforms, and examination fees. We offer remedial classes for struggling students and advanced classes for high achievers. Career guidance counselors help students plan their future paths. Regular study groups and peer mentoring create a supportive learning environment.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu1.jpg', alt: 'Secondary school students' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu2.jpg', alt: 'Students in science lab' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edugradu2.jpg', alt: 'O-Level graduation' }
        ],
        stats: {
          beneficiaries: 98,
          budget: {
            'Tuition Fees': 45,
            'Textbooks': 25,
            'Examination Fees': 20,
            'Study Materials': 10
          }
        }
      },
      {
        slug: 'higher-education',
        title: 'Higher Education',
        icon: 'Users',
        layout: 'EducationProgramLayout',
        description: 'University and college scholarships for exceptional students from disadvantaged backgrounds.',
        details: 'Dzikwa Trust students normally graduate from high school with good grades and may proceed to colleges and universities under sponsorship. We support students in pursuing degrees in various fields including medicine, engineering, business, education, and social sciences. Our higher education program covers tuition fees, accommodation, study materials, and living expenses. We provide mentorship from professionals in their chosen fields and internship opportunities. Many of our graduates return to serve their communities, creating a cycle of positive impact.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edugradu2.jpg', alt: 'University graduation ceremony' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu2.jpg', alt: 'University students studying' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu1.jpg', alt: 'Graduation celebration' }
        ],
        stats: {
          beneficiaries: 56,
          budget: {
            'Tuition': 50,
            'Accommodation': 25,
            'Living Expenses': 15,
            'Study Materials': 10
          }
        }
      },
      {
        slug: 'ict-training',
        title: 'ICT Training',
        icon: 'Monitor',
        layout: 'DefaultProgramLayout',
        description: 'Computer literacy and digital skills training for students and community members.',
        details: 'The ICT Programme was founded in 2011 to bridge the digital divide for Dzikwa Trust students. Over the years, it has evolved from a basic literacy workshop into a comprehensive certification center that now welcomes members of the local community. In response to the COVID-19 pandemic, the programme received crucial grants to upgrade its digital infrastructure, allowing for remote learning and modernized facilities. Today, we are proud to have 200+ enrollees in the International Certification of Digital Literacy (ICDL) programme.\n\nOur state-of-the-art training facilities are managed by certified professionals who provide hands-on guidance. We operate on year-round flexible schedules to accommodate both students and working community members.\n\nICDL PROFESSIONAL COURSES (18):\n- Computer Essentials\n- Online Essentials\n- Word Processing\n- Spreadsheets\n- Using Databases\n- Presentation\n- IT Security\n- Online Collaboration\n- Image Editing\n- Web Editing\n- Project Planning\n- 2D Computer Aided Design\n- Health Information Systems Usage\n- ICT in Education\n- Digital Marketing\n- Management Information Systems\n- Computing\n- Data Protection\n\nICDL WORKFORCE COURSES (6):\n- Computer Essentials\n- Online Essentials\n- Application Essentials\n- Teamwork Essentials\n- Cyber Security Essentials\n- Remote Work Essentials',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/ict1.jpg', alt: 'Computer lab with students' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/E-learning1.jpg', alt: 'ICT training session' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/ict1.jpg', alt: 'ICDL certification ceremony' }
        ],
        stats: {
          beneficiaries: 200,
          budget: {
            'Equipment': 35,
            'Instructor Fees': 30,
            'Certification': 25,
            'Materials': 10
          }
        }
      },
      {
        slug: 'edu4talent',
        title: 'Edu4Talent Program',
        icon: 'Briefcase',
        layout: 'Edu4TalentProgramLayout',
        description: 'Career guidance, mentorship, and employability skills for youth transitioning to professional life.',
        details: 'The Edu4Talent program bridges the gap between education and employment. We provide comprehensive career counseling, professional mentorship, entrepreneurship training, and soft skills development. Our network of industry professionals guides students in resume writing, interview preparation, and workplace readiness. We organize career fairs, internship placements, and networking events. The program has helped over 150 young people secure meaningful employment or start their own businesses.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu1.jpg', alt: 'Career guidance workshop' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edu2.jpg', alt: 'Mentorship session' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/edugradu2.jpg', alt: 'Young entrepreneurs' }
        ],
        stats: {
          beneficiaries: 150,
          budget: {
            'Mentorship': 35,
            'Skills Training': 30,
            'Career Events': 20,
            'Resources': 15
          }
        }
      }
    ]
  },
  {
    id: 'wellbeing',
    slug: 'wellbeing',
    title: 'Wellbeing',
    subtitle: 'Nurturing Health, Ensuring Dignity',
    icon: Heart,
    description: 'Holistic health and social development programs for community wellbeing.',
    longDescription: 'Our wellbeing programs adopt a holistic approach to child development, addressing physical health, nutritional needs, mental wellness, and social stability.',
    layout: 'WellbeingProgramLayout',
    color: 'bg-red-100 text-red-600 border-red-200',
    heroImage: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/nutrition4.jpg',
    stats: {
      beneficiaries: 1200
    },
    subPrograms: [
      {
        slug: 'nutrition',
        title: 'Nutrition',
        icon: 'Heart',
        layout: 'WellbeingProgramLayout',
        description: 'School feeding programs and nutrition education for children and families.',
        details: 'Dzikwa Trust provides daily hot meals for its children. The meal consists of sadza and vegetables supplemented by meat or beans. Our nutrition program has served over 2.2 million meals since 2008. We prepare nutritious, balanced meals using locally sourced ingredients to support local farmers. Each meal is designed to meet the dietary needs of growing children, providing essential proteins, carbohydrates, vitamins, and minerals. Our kitchen staff follows strict hygiene protocols and food safety standards. We also run nutrition education workshops for parents and guardians, teaching them about balanced diets, meal planning, and food preservation techniques.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/nutrition4.jpg', alt: 'Children receiving hot meals' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/nutrition4.jpg', alt: 'Kitchen staff preparing meals' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/nutrition4.jpg', alt: 'Nutrition education workshop' }
        ],
        stats: {
          beneficiaries: 400,
          budget: {
            'Food Supplies': 50,
            'Kitchen Operations': 25,
            'Nutrition Education': 15,
            'Equipment': 10
          }
        }
      },
      {
        slug: 'health-care',
        title: 'Health Care',
        icon: 'Stethoscope',
        layout: 'WellbeingProgramLayout',
        description: 'Basic healthcare services, health education, and medical support.',
        details: 'Mobile health clinics serve 15 communities, providing basic healthcare and vaccinations. Our health program includes regular medical checkups, immunizations, deworming campaigns, and treatment of common illnesses. We partner with local clinics and hospitals to ensure children receive specialized care when needed. Health education sessions cover topics like hygiene, disease prevention, reproductive health, and first aid. We provide health insurance for all program beneficiaries and maintain medical records for continuity of care. Emergency medical support is available 24/7 for urgent cases.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/healthy3.jpg', alt: 'Medical checkup session' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/healthy3.jpg', alt: 'Vaccination drive' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/healthy3.jpg', alt: 'Health education workshop' }
        ],
        stats: {
          beneficiaries: 1200,
          budget: {
            'Medical Supplies': 40,
            'Healthcare Services': 35,
            'Health Education': 15,
            'Emergency Care': 10
          }
        }
      },
      {
        slug: 'girls-empowerment',
        title: 'Girls Empowerment',
        icon: 'HeartHandshake',
        layout: 'WellbeingProgramLayout',
        description: 'Empowering young women through mentorship and life skills training.',
        details: 'Creating a safe environment for adolescent girls to develop leadership skills and access mentorship. Our girls empowerment program addresses the unique challenges faced by young women in our community. We provide menstrual hygiene products, education on reproductive health, and life skills training. Weekly mentorship sessions connect girls with successful women role models from various professions. Leadership workshops build confidence and public speaking skills. We also run vocational training in tailoring, hairdressing, and entrepreneurship to ensure economic independence.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/sisterhood2.jpg', alt: 'Girls empowerment workshop' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/sisterhood2.jpg', alt: 'Mentorship session' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/sisterhood2.jpg', alt: 'Leadership training' }
        ],
        stats: {
          beneficiaries: 180,
          budget: {
            'Mentorship Programs': 35,
            'Skills Training': 30,
            'Hygiene Supplies': 20,
            'Leadership Development': 15
          }
        }
      }
    ]
  },
  {
    id: 'arts-sports-community',
    slug: 'arts-sports-community',
    title: 'Arts, Sports & Community',
    subtitle: 'Unleashing Talent, Building Community',
    icon: Award,
    description: 'Nurturing talent, promoting teamwork, and building strong community bonds.',
    longDescription: 'Beyond the classroom, Dzikwa Trust fosters creativity, discipline, and community spirit through vigorous arts and sports programs.',
    layout: 'ArtsSportsCommunityLayout',
    color: 'bg-purple-100 text-purple-600 border-purple-200',
    heroImage: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/performing%20art2.jpg',
    stats: {
      beneficiaries: 450
    },
    subPrograms: [
      {
        slug: 'performing-arts',
        title: 'Performing Arts',
        icon: 'Music',
        layout: 'ArtsSportsCommunityLayout',
        description: 'Fostering creativity through music, dance, and drama.',
        details: 'Our performing arts program provides a creative outlet for children, helping them develop self-expression, confidence, and cultural pride. We offer training in traditional Zimbabwean dance, contemporary dance, choir, drama, and poetry. Our dance troupe has won multiple national competitions and performed at international cultural festivals. Students learn to play traditional instruments like mbira and drums, as well as modern instruments. Weekly rehearsals and monthly performances give students opportunities to showcase their talents. The program also includes costume design, stage management, and event planning skills.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/performing%20art2.jpg', alt: 'Traditional dance performance' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/performing%20art2.jpg', alt: 'Choir performance' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/performing%20art2.jpg', alt: 'Drama rehearsal' }
        ],
        stats: {
          beneficiaries: 200,
          budget: {
            'Instruments & Equipment': 35,
            'Instructors': 30,
            'Costumes & Props': 20,
            'Performance Venues': 15
          }
        }
      },
      {
        slug: 'sports',
        title: 'Sports',
        icon: 'Medal',
        layout: 'ArtsSportsCommunityLayout',
        description: 'Promoting physical health and teamwork through sports.',
        details: 'Our sports program includes soccer, netball, and athletics. We organize regular tournaments to foster healthy competition and teamwork. Students receive professional coaching from certified trainers who develop their skills and sportsmanship. We provide quality sports equipment, uniforms, and access to well-maintained playing fields. Inter-school competitions and community sports days promote physical fitness and social cohesion. Talented athletes receive specialized training and opportunities to compete at district and national levels. The program emphasizes discipline, perseverance, and fair play.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/IMG_6268.jpg', alt: 'Soccer match in progress' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/IMG_6268.jpg', alt: 'Netball team training' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/IMG_6268.jpg', alt: 'Athletics competition' }
        ],
        stats: {
          beneficiaries: 250,
          budget: {
            'Sports Equipment': 35,
            'Coaching': 30,
            'Uniforms': 20,
            'Tournaments': 15
          }
        }
      }
    ]
  },
  {
    id: 'reforestation-food-security',
    slug: 'reforestation-food-security',
    title: 'Reforestation & Food Security',
    subtitle: 'Sustaining Nature, Nourishing Communities',
    icon: TreePine,
    description: 'Environmental conservation and sustainable agriculture initiatives.',
    longDescription: 'Our environmental program (ReFoSec) integrates conservation with community sustenance. We teach our children and the wider community to be stewards of the earth.',
    color: 'bg-green-100 text-green-600 border-green-200',
    heroImage: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/485062639_639700622293517_6501451786983758671_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=HAwhq887nG8Q7kNvwHIkS1f&_nc_oc=Adn2vc2M0he9VteeHmitHEW6h-NZeG4NkYpCeP_hcPh2fujj3O3seQtXdLJBCL7dWatwxJITIIgH6QJVqPVMg1X8&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=XAWlkthcs8uC3ptw3Wf2aw&oh=00_AfqwaQLkd5tZHsLLu5A2tqU7-6SCVoxr7V5bjPzY_-iHtA&oe=69801FB5',
    stats: {
      beneficiaries: 1500
    },
    subPrograms: [
      {
        slug: 'nursery-reforestation',
        title: 'Nursery & Reforestation',
        icon: 'TreePine',
        layout: 'NurseryReforestationLayout',
        description: 'Tree nurseries and reforestation projects to combat deforestation.',
        details: 'Planted 10,000+ trees and established 5 community nurseries. Our reforestation program focuses on indigenous species including musasa, muonde, and mopane trees that support local wildlife and restore native ecosystems. Community volunteers participate in monthly tree-planting events, creating green corridors and urban forests. We maintain nursery beds with proper irrigation and shade structures. Seedlings are carefully monitored and transplanted when ready. School environmental clubs adopt trees and track their growth. The program has transformed barren areas into thriving green spaces.',
        gallery: [
          { type: 'image', src: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/485062639_639700622293517_6501451786983758671_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=HAwhq887nG8Q7kNvwHIkS1f&_nc_oc=Adn2vc2M0he9VteeHmitHEW6h-NZeG4NkYpCeP_hcPh2fujj3O3seQtXdLJBCL7dWatwxJITIIgH6QJVqPVMg1X8&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=XAWlkthcs8uC3ptw3Wf2aw&oh=00_AfqwaQLkd5tZHsLLu5A2tqU7-6SCVoxr7V5bjPzY_-iHtA&oe=69801FB5', alt: 'Tree planting event' },
          { type: 'image', src: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/485062639_639700622293517_6501451786983758671_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=HAwhq887nG8Q7kNvwHIkS1f&_nc_oc=Adn2vc2M0he9VteeHmitHEW6h-NZeG4NkYpCeP_hcPh2fujj3O3seQtXdLJBCL7dWatwxJITIIgH6QJVqPVMg1X8&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=XAWlkthcs8uC3ptw3Wf2aw&oh=00_AfqwaQLkd5tZHsLLu5A2tqU7-6SCVoxr7V5bjPzY_-iHtA&oe=69801FB5', alt: 'Tree nursery beds' },
          { type: 'image', src: 'https://scontent-jnb2-1.xx.fbcdn.net/v/t39.30808-6/485062639_639700622293517_6501451786983758671_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=HAwhq887nG8Q7kNvwHIkS1f&_nc_oc=Adn2vc2M0he9VteeHmitHEW6h-NZeG4NkYpCeP_hcPh2fujj3O3seQtXdLJBCL7dWatwxJITIIgH6QJVqPVMg1X8&_nc_zt=23&_nc_ht=scontent-jnb2-1.xx&_nc_gid=XAWlkthcs8uC3ptw3Wf2aw&oh=00_AfqwaQLkd5tZHsLLu5A2tqU7-6SCVoxr7V5bjPzY_-iHtA&oe=69801FB5', alt: 'Young trees growing' }
        ],
        stats: {
          beneficiaries: 10000,
          budget: {
            'Seedlings': 35,
            'Nursery Infrastructure': 30,
            'Tools & Equipment': 20,
            'Community Training': 15
          }
        }
      },
      {
        slug: 'horticulture',
        title: 'Horticulture',
        icon: 'Sprout',
        layout: 'HorticultureLayout',
        description: 'Vegetable gardening and crop production for food security.',
        details: 'Community gardens producing vegetables for 200 families. Our horticulture program teaches sustainable farming practices using organic methods. Families grow tomatoes, onions, spinach, carrots, cabbage, and beans in community plots. Drip irrigation systems conserve water while ensuring optimal plant growth. Composting workshops turn waste into nutrient-rich fertilizer. Crop rotation prevents soil depletion and pest buildup. Harvests provide fresh, nutritious food for households with surplus sold at local markets for income generation.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/refosec2.jpg', alt: 'Community vegetable garden' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/refosec2.jpg', alt: 'Harvesting fresh vegetables' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/refosec2.jpg', alt: 'Drip irrigation system' }
        ],
        stats: {
          beneficiaries: 200,
          budget: {
            'Seeds & Seedlings': 30,
            'Irrigation Systems': 30,
            'Tools': 25,
            'Training': 15
          }
        }
      },
      {
        slug: 'orchard-apiary',
        title: 'Orchard & Apiary',
        icon: 'Apple',
        layout: 'OrchardApiaryLayout',
        description: 'Fruit orchards and beekeeping for sustainable income and biodiversity.',
        details: 'Our orchard and apiary program combines fruit tree cultivation with beekeeping. We have established orchards with mango, guava, avocado, and citrus trees. Beehives provide pollination services while producing honey for local markets. The program trains community members in fruit tree management, pruning techniques, and beekeeping practices. Harvests generate income for families while improving nutrition. The integration of bees and fruit trees creates a sustainable ecosystem that benefits both people and the environment.',
        gallery: [
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/refosec2.jpg', alt: 'Fruit orchard' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/refosec2.jpg', alt: 'Beekeeping training' },
          { type: 'image', src: 'https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/refosec2.jpg', alt: 'Honey harvesting' }
        ],
        stats: {
          beneficiaries: 150,
          budget: {
            'Fruit Trees': 30,
            'Beehives & Equipment': 35,
            'Training': 20,
            'Maintenance': 15
          }
        }
      }
    ]
  }
];

export default programsData;