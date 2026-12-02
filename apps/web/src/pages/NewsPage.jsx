import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Calendar, ArrowRight, Loader2, Search } from 'lucide-react';
import { getArticles } from '@/service/serviceApi.js';
import { Badge } from '@/components/ui/badge';

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  
  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const data = await getArticles();
        setNews(data || []);
      } catch (error) {
        console.error("Failed to fetch news:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const filteredNews = useMemo(() => {
    return news
      .filter(item => {
        if (activeFilter === 'all') return true;
        return item.article_type === activeFilter;
      })
      .filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.summary && item.summary.toLowerCase().includes(searchTerm.toLowerCase()))
      );
  }, [searchTerm, news, activeFilter]);

  return (
    <>
      <Helmet>
        <title>News & Updates - Dzikwa Trust</title>
        <meta name="description" content="Stay up-to-date with the latest news, events, and stories from Dzikwa Trust and our community." />
      </Helmet>
      
      <section className="relative py-32 bg-cover bg-center" style={{ backgroundImage: "url('https://tcsdtzmaybuqyviywghy.supabase.co/storage/v1/object/public/Images/DJI_20250919090416_0172_D.jpg')"}}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1 initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}} className="text-4xl md:text-6xl font-bold mb-6">News & Updates</motion.h1>
          <motion.p initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8, delay: 0.2}} className="text-xl md:text-2xl max-w-3xl mx-auto">Follow our journey and see the impact we're making.</motion.p>
        </div>
      </section>

      <div className="bg-light-custom py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input type="text" placeholder="Search articles..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-12 pr-4 py-3 border rounded-full w-full shadow-sm focus:ring-2 focus:ring-primary-custom" />
            </div>
            <div className="bg-white p-1.5 rounded-full shadow-sm flex items-center space-x-1">
              <Button variant={activeFilter === 'all' ? 'secondary' : 'ghost'} onClick={() => setActiveFilter('all')} className="rounded-full">All</Button>
              <Button variant={activeFilter === 'article' ? 'secondary' : 'ghost'} onClick={() => setActiveFilter('article')} className="rounded-full">News</Button>
              <Button variant={activeFilter === 'newsletter' ? 'secondary' : 'ghost'} onClick={() => setActiveFilter('newsletter')} className="rounded-full">Newsletters</Button>
            </div>
          </div>

          {loading ? (
            <div className="text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary-custom mx-auto" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.length > 0 ? filteredNews.map((item, index) => (
                <motion.div 
                  key={item.id} 
                  initial={{opacity: 0, y: 50}} 
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{duration: 0.5, delay: index * 0.1}} 
                  className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col group"
                >
                  <Link to={`/news/${item.slug}`} className="block">
                    <div className="relative aspect-square overflow-hidden">
                      <img src={item.image_url || 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?q=80&w=1974&auto=format&fit=crop'} alt={item.title} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110" />
                      <Badge variant="secondary" className="absolute top-3 right-3 capitalize">{item.article_type}</Badge>
                    </div>
                  </Link>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center text-sm text-gray-500 mb-2"> {/* Adjusted from mb-3 to mb-2 */}
                      <Calendar className="w-4 h-4 mr-2 text-primary-custom" />
                      <span>{new Date(item.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <h3 className="text-xl font-bold text-dark-custom mb-3 flex-grow group-hover:text-primary-custom transition-colors"> {/* Adjusted from mb-3 to mb-2 on h3, now mb-3 to give more space from above */}
                      <Link to={`/news/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.summary}</p> {/* Adjusted from mb-5 to mb-4 */}
                    <div className="mt-auto">
                      <Link to={`/news/${item.slug}`}>
                        <Button variant="link" className="p-0 text-primary-custom font-semibold group-hover:underline">Read More <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" /></Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full text-center py-12">
                  <h3 className="text-2xl font-semibold text-dark-custom">No articles found.</h3>
                  <p className="text-gray-600 mt-2">Try adjusting your search or filter, or check back later for new updates.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NewsPage;