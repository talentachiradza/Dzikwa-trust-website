import { programsData } from '@/components/programs/data';

let articlesCache = [];
let storiesCache = [];

// ✅ Fetch and cache dynamic data (articles + stories)
const fetchDataIfNeeded = async () => {
  try {
    if (articlesCache.length === 0 || storiesCache.length === 0) {
      const { getArticles, getStories } = await import('@/service/serviceApi.js');
      if (getArticles) articlesCache = await getArticles() || [];
      if (getStories) storiesCache = await getStories() || [];
    }
  } catch (error) {
    console.error("Error fetching dynamic data for chatbot:", error);
  }
};

// ✅ Knowledge Base: covers full website scope
const getKnowledgeBase = () => [
  // --- Greetings ---
  {
    keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon'],
    response: "Hello 👋 I'm the Dzikwa Trust assistant. How can I help you today? You can ask about our programs, team, news, or how to get involved.",
  },

  // --- About Dzikwa ---
  {
    keywords: ['about', 'dzikwa trust', 'who are you', 'mission', 'vision', 'values', 'history', 'what is dzikwa'],
    response: "Dzikwa Trust, founded in 2002, is a non-profit organization in Zimbabwe focused on empowering orphans and vulnerable children through education, wellbeing, and community programs. Our mission is to create sustainable change through holistic development. Learn more on our <a href='/about' class='text-primary-custom underline font-semibold'>About Us</a> page.",
  },

  // --- Team ---
  {
    keywords: ['team', 'board', 'staff', 'director', 'leadership', 'who runs', 'management'],
    response: "Our passionate team and board drive everything we do. We have dedicated professionals committed to making a difference in children's lives. Meet them on the <a href='/team' class='text-primary-custom underline font-semibold'>Our Team</a> page.",
  },

  // --- Contact & Volunteering ---
  {
    keywords: ['contact', 'email', 'address', 'phone', 'volunteer', 'get in touch', 'reach you', 'location'],
    response: "We'd love to connect! Find all our contact details, office location, and volunteering opportunities on the <a href='/contact' class='text-primary-custom underline font-semibold'>Contact</a> page. You can also email us or call directly.",
  },

  // --- Donations & Sponsorship ---
  {
    keywords: ['donate', 'support', 'help', 'give', 'fund', 'contribution', 'financial support'],
    response: "Thank you for your generosity ❤️ You can make secure donations through our <a href='/donate' class='text-primary-custom underline font-semibold'>Donate</a> page. Every contribution helps transform lives!",
  },
  {
    keywords: ['sponsor', 'sponsorship', 'sponsor a child', 'child sponsorship'],
    response: "Sponsoring a child changes a life forever 🌟 Through our sponsorship program, you can directly support a child's education, health, and wellbeing. Learn more on our <a href='/sponsor' class='text-primary-custom underline font-semibold'>Sponsor</a> page.",
  },
  {
    keywords: ['in-kind', 'in kind', 'donate items', 'donate goods', 'material donation'],
    response: "We also accept in-kind donations! Items like school supplies, clothing, and educational materials make a huge difference. Visit our <a href='/in-kind-donation' class='text-primary-custom underline font-semibold'>In-Kind Donation</a> page for details.",
  },

  // --- Programs Overview ---
  {
    keywords: ['program', 'programmes', 'initiatives', 'activities', 'projects', 'what do you do', 'services'],
    response: `Our core programs include ${programsData.map(p => p.title).join(', ')}. Each program is designed to create lasting impact. Visit the <a href='/programs' class='text-primary-custom underline font-semibold'>Programs</a> page for full details.`,
  },

  // --- Individual Programs & Subprograms ---
  ...programsData.map(program => ({
    keywords: [program.title.toLowerCase(), program.id, ...program.title.toLowerCase().split(' ')],
    response: `<strong>${program.title}:</strong> ${program.description} This includes sub-programs such as ${program.subPrograms.map(sp => sp.title).join(', ')}. <a href='/programs' class='text-primary-custom underline font-semibold'>Learn more here</a>.`,
  })),
  ...programsData.flatMap(p => p.subPrograms.map(subProgram => ({
    keywords: [subProgram.title.toLowerCase(), subProgram.slug, ...subProgram.title.toLowerCase().split(' ')],
    response: `<strong>${subProgram.title}:</strong> ${subProgram.details} <a href='/programs/${subProgram.slug}' class='text-primary-custom underline font-semibold'>Explore this program</a>.`,
  }))),

  // --- Education Program ---
  {
    keywords: ['education', 'school', 'learning', 'students', 'academic', 'tutoring'],
    response: "Our Education Program provides quality learning opportunities, school supplies, tutoring, and scholarships to vulnerable children. We believe education is the key to breaking the cycle of poverty. <a href='/programs' class='text-primary-custom underline font-semibold'>Learn more</a>.",
  },

  // --- Wellbeing Program ---
  {
    keywords: ['wellbeing', 'health', 'nutrition', 'food', 'medical', 'healthcare'],
    response: "Our Wellbeing Program focuses on nutrition, healthcare, and psychosocial support to ensure children grow up healthy and strong. <a href='/programs' class='text-primary-custom underline font-semibold'>Discover more</a>.",
  },

  // --- Reforestation Program ---
  {
    keywords: ['reforestation', 'trees', 'environment', 'climate', 'planting', 'green'],
    response: "We've planted over 100,000 trees! Our Reforestation Program combats climate change, restores ecosystems, and creates sustainable livelihoods. <a href='/programs' class='text-primary-custom underline font-semibold'>See our impact</a>.",
  },

  // --- Arts, Sports & Community ---
  {
    keywords: ['arts', 'sports', 'community', 'culture', 'performing', 'athletics', 'talent'],
    response: "Our Arts, Sports & Community Program nurtures talent through performing arts, sports training, and cultural activities. We believe in holistic development! <a href='/programs' class='text-primary-custom underline font-semibold'>Explore more</a>.",
  },

  // --- News Section ---
  {
    keywords: ['news', 'latest', 'events', 'updates', 'newsletter', 'announcements', 'blog'],
    response: () => {
      const latest = articlesCache.slice(0, 3).map(n => n.title).join('; ');
      return `Stay updated with our latest news and stories on the <a href='/news' class='text-primary-custom underline font-semibold'>News</a> page. Recent highlights include: ${latest || 'new stories coming soon!'}`;
    },
  },
  ...(articlesCache.length > 0 ? articlesCache.map(article => ({
    keywords: article.title?.toLowerCase()?.split(' ') || [],
    response: `<strong>"${article.title}":</strong> ${article.summary || 'Read more online.'} Published on ${new Date(article.published_date).toLocaleDateString()}. <a href='/news/${article.slug}' class='text-primary-custom underline font-semibold'>Read full article</a>.`,
  })) : []),

  // --- Success Stories ---
  {
    keywords: ['success', 'stories', 'beneficiaries', 'impact', 'alumni', 'testimonials', 'transformation'],
    response: () => {
      const names = storiesCache.slice(0, 5).map(s => s.name).join(', ');
      return `We're proud of our impact! Success stories include ${names || 'many amazing individuals'}. These stories showcase real transformation. <a href='/news' class='text-primary-custom underline font-semibold'>Read their stories</a>.`;
    },
  },
  ...(storiesCache.length > 0 ? storiesCache.map(story => ({
    keywords: [story.name?.toLowerCase(), ...(story.name?.toLowerCase()?.split(' ') || [])],
    response: `Here's the inspiring story of <strong>${story.name}</strong>: "${story.quote}" <a href='/story/${story.slug}' class='text-primary-custom underline font-semibold'>Read the full story</a>.`,
  })) : []),

  // --- Gallery & Reports ---
  {
    keywords: ['gallery', 'photos', 'images', 'media', 'pictures', 'videos'],
    response: "Browse our journey through pictures and videos on the <a href='/gallery' class='text-primary-custom underline font-semibold'>Gallery</a> page. See the impact we're making!",
  },
  {
    keywords: ['report', 'financial', 'annual', 'transparency', 'accountability', 'documents'],
    response: "We value accountability and transparency. View our annual and financial reports on the <a href='/annual-reports' class='text-primary-custom underline font-semibold'>Reports</a> page.",
  },

  // --- How to Help ---
  {
    keywords: ['how can i help', 'get involved', 'participate', 'join', 'contribute'],
    response: "There are many ways to help! You can <a href='/donate' class='text-primary-custom underline font-semibold'>donate</a>, <a href='/sponsor' class='text-primary-custom underline font-semibold'>sponsor a child</a>, <a href='/contact' class='text-primary-custom underline font-semibold'>volunteer</a>, or spread the word about our work. Every action counts!",
  },

  // --- Admin Access ---
  {
    keywords: ['admin', 'login', 'dashboard', 'portal', 'staff access'],
    response: "Staff members can log in via the <a href='/login' class='text-primary-custom underline font-semibold'>Admin Login</a> page to manage content and data.",
  },

  // --- Thanks ---
  {
    keywords: ['thank you', 'thanks', 'great', 'appreciate', 'awesome', 'helpful'],
    response: "You're most welcome! 🙏 Is there anything else you'd like to know about our programs, donation options, or how to get involved?",
  },

  // --- Goodbye ---
  {
    keywords: ['bye', 'goodbye', 'see you', 'later', 'exit'],
    response: "Thank you for chatting with me! Feel free to return anytime. Together, we can make a difference! 🌟",
  },
];

// ✅ Search Function (with fallback)
export const searchKnowledgeBase = async (query) => {
  await fetchDataIfNeeded();
  const knowledge = getKnowledgeBase();
  const lowerQuery = query.toLowerCase();

  let bestMatch = { score: 0, response: null };

  for (const item of knowledge) {
    let currentScore = 0;
    for (const keyword of item.keywords) {
      if (lowerQuery.includes(keyword)) {
        currentScore += keyword.length;
      }
    }

    if (currentScore > bestMatch.score) {
      const response = typeof item.response === 'function' ? item.response() : item.response;
      bestMatch = { score: currentScore, response };
    }
  }

  return bestMatch.response || 
    "I'm sorry, I couldn't find exact information on that 😅. You can ask about our programs, donations, news, team, or contact details — or visit our <a href='/' class='text-primary-custom underline font-semibold'>homepage</a> to explore more.";
};