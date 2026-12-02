import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Loader2 } from 'lucide-react';
import { getArticles } from "@/service/serviceApi.js";

const LatestNewsSection = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        // Fetch only the latest 3 articles for the home page
        const data = await getArticles(3);
        setArticles(data || []);
      } catch (err) {
        console.error("Error fetching articles:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <section className="py-24 bg-white dark:bg-background-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark-color mb-4">
            Latest News & Updates
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed about our latest activities, achievements, and community stories.
          </p>
        </motion.div>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary-custom" />
          </div>
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((newsItem, index) => (
              <motion.div
                key={newsItem.id || newsItem.slug}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-secondary-color rounded-2xl shadow-lg overflow-hidden flex flex-col card-hover group"
              >
                <Link to={`/news/${newsItem.slug}`} className="block">
                    <div className="overflow-hidden aspect-square">
                    <img
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        alt={newsItem.title}
                        src={newsItem.image_url || "https://images.unsplash.com/photo-1662485732745-5a841bfe7f65"}
                        loading="lazy"
                    />
                    </div>
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Calendar className="w-4 h-4 mr-2 text-primary-custom" />
                    <span>
                      {newsItem.published_date
                        ? new Date(newsItem.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
                        : "No date"}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-dark-color mb-3 flex-1 group-hover:text-primary-custom transition-colors duration-300">
                    <Link to={`/news/${newsItem.slug}`}>{newsItem.title}</Link>
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm line-clamp-3">
                    {newsItem.summary || ''}
                  </p>
                  <Link to={`/news/${newsItem.slug}`} className="mt-auto">
                    <Button
                      variant="outline"
                      className="w-full border-primary-custom text-primary-custom hover:bg-primary-custom hover:text-white rounded-full group-hover:shadow-lg transition-all duration-300"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-gray-500">
             <p>No news articles have been published yet.</p>
          </div>
        )}

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Link to="/news">
            <Button size="lg" className="bg-primary-custom hover:bg-primary-hover text-white rounded-full font-bold px-8 py-3">
              View All News
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default LatestNewsSection;