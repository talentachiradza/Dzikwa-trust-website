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
    keywords: ['hello', 'hi', 'hey'],
    response: "Hello 👋 I'm the Dzikwa Trust assistant. How can I help you today? You can ask about our programs, team, news, or how to get involved.",
  },

  // --- About Dzikwa ---
  {
    keywords: ['about', 'dzikwa trust', 'who are you', 'mission', 'vision', 'values', 'history'],
    response: "Dzikwa Trust, founded in 2002, is a non-profit organization in Zimbabwe focused on empowering orphans and vulnerable children through education, wellbeing, and community programs. Learn more on our <a href='/about' class='text-primary-custom underline'>About Us</a> page.",
  },

  // --- Team ---
  {
    keywords: ['team', 'board', 'staff', 'director', 'leadership'],
    response: "Our passionate team and board drive everything we do. Meet them on the <a href='/team' class='text-primary-custom underline'>Our Team</a> page.",
  },

  // --- Contact & Volunteering ---
  {
    keywords: ['contact', 'email', 'address', 'phone', 'volunteer', 'get in touch'],
    response: "We’d love to connect! Find all our details and volunteering info on the <a href='/contact' class='text-primary-custom underline'>Contact</a> page.",
  },

  // --- Donations & Sponsorship ---
  {
    keywords: ['donate', 'support', 'help', 'give', 'fund'],
    response: "Thank you for your generosity ❤️ You can make secure donations through our <a href='/donate' class='text-primary-custom underline'>Donate</a> page.",
  },
  {
    keywords: ['sponsor', 'sponsorship', 'sponsor a child'],
    response: "Sponsoring a child changes a life forever 🌟 Learn more on our <a href='/sponsor' class='text-primary-custom underline'>Sponsor</a> page.",
  },

  // --- Programs Overview ---
  {
    keywords: ['program', 'initiatives', 'activities', 'projects', 'what do you do'],
    response: `Our core programs include ${programsData.map(p => p.title).join(', ')}. Visit the <a href='/programs' class='text-primary-custom underline'>Programs</a> page for details.`,
  },

  // --- Individual Programs & Subprograms ---
  ...programsData.map(program => ({
    keywords: [program.title.toLowerCase(), program.id],
    response: `${program.title}: ${program.description} Includes sub-programs such as ${program.subPrograms.map(sp => sp.title).join(', ')}. Learn more on our <a href='/programs' class='text-primary-custom underline'>Programs</a> page.`,
  })),
  ...programsData.flatMap(p => p.subPrograms.map(subProgram => ({
    keywords: [subProgram.title.toLowerCase(), subProgram.slug],
    response: `${subProgram.title}: ${subProgram.details} <a href='/programs/${subProgram.slug}' class='text-primary-custom underline'>Learn more here</a>.`,
  }))),

  // --- News Section ---
  {
    keywords: ['news', 'latest', 'events', 'updates', 'newsletter'],
    response: () => {
      const latest = articlesCache.slice(0, 3).map(n => n.title).join('; ');
      return `See our latest updates and stories on the <a href='/news' class='text-primary-custom underline'>News</a> page. Recent highlights include: ${latest || 'new stories coming soon!'}`;
    },
  },
  ...articlesCache.map(article => ({
    keywords: article.title?.toLowerCase()?.split(' ') || [],
    response: `“${article.title}”: ${article.summary || 'Read more online.'} Published on ${new Date(article.published_date).toLocaleDateString()}. <a href='/news/${article.slug}' class='text-primary-custom underline'>Read full article</a>.`,
  })),

  // --- Success Stories ---
  {
    keywords: ['success', 'stories', 'beneficiaries', 'impact', 'alumni'],
    response: () => {
      const names = storiesCache.map(s => s.name).join(', ');
      return `We’re proud of our impact! Success stories include ${names || 'many amazing individuals'} — explore more on our <a href='/stories' class='text-primary-custom underline'>Stories</a> section.`;
    },
  },
  ...storiesCache.map(story => ({
    keywords: [story.name?.toLowerCase(), ...(story.name?.toLowerCase()?.split(' ') || [])],
    response: `Here’s the story of ${story.name}: “${story.quote}” <a href='/story/${story.slug}' class='text-primary-custom underline'>Read more</a>.`,
  })),

  // --- Gallery & Reports ---
  {
    keywords: ['gallery', 'photos', 'images', 'media'],
    response: "Browse our journey through pictures on the <a href='/gallery' class='text-primary-custom underline'>Gallery</a> page.",
  },
  {
    keywords: ['report', 'financial', 'annual', 'transparency'],
    response: "We value accountability. View our annual and financial reports on the <a href='/annual-reports' class='text-primary-custom underline'>Reports</a> page.",
  },

  // --- Admin Access ---
  {
    keywords: ['admin', 'login', 'dashboard', 'portal'],
    response: "Staff members can log in via the <a href='/login' class='text-primary-custom underline'>Admin Login</a> page.",
  },

  // --- Thanks ---
  {
    keywords: ['thank you', 'thanks', 'great', 'appreciate'],
    response: "You're most welcome 🙏 Would you like to know more about our programs or donation options?",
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
    "I'm sorry, I couldn't find exact info on that 😅. You can ask about our programs, donations, news, or contact details — or visit our <a href='/' class='text-primary-custom underline'>homepage</a>.";
};