import React, { useEffect, useState } from 'react';
    import { motion } from 'framer-motion';
    import { Star, Loader2 } from 'lucide-react';
    import { Link } from 'react-router-dom';
    import { Button } from '@/components/ui/button';
    import {
      Carousel,
      CarouselContent,
      CarouselItem,
      CarouselNext,
      CarouselPrevious,
    } from "@/components/ui/carousel";
    import Autoplay from "embla-carousel-autoplay";
    import { getStories } from '@/service/serviceApi.js';

    const SuccessStories = () => {
      const [stories, setStories] = useState([]);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const fetchStories = async () => {
          try {
            const data = await getStories();
            setStories(data || []);
          } catch (err) {
            console.error("Failed to fetch stories:", err);
            setStories([]);
          } finally {
            setLoading(false);
          }
        };
        fetchStories();
      }, []);

      if (loading) {
        return (
          <section className="py-24 bg-light-custom">
            <div className="flex justify-center items-center min-h-[40vh]">
              <Loader2 className="w-8 h-8 animate-spin text-primary-custom" />
            </div>
          </section>
        );
      }

      if (stories.length === 0) {
        return null; // Don't render the section if there are no stories
      }

      return (
        <section className="py-24 bg-light-custom">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <h2 className="text-3xl md:text-5xl font-extrabold text-dark-color mb-4">
                Voices of Change
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Real stories from real people whose lives have been transformed through our programs.
              </p>
            </motion.div>

            <Carousel
              opts={{ align: "start", loop: stories.length > 1 }}
              plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {stories.map((story) => (
                  <CarouselItem key={story.id || story.slug} className="md:basis-1/2 lg:basis-1/3 pl-4">
                    <motion.div
                      className="p-1 h-full"
                      whileHover={{ y: -8 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className="bg-white dark:bg-secondary-color rounded-2xl card-container shadow-lg h-full flex flex-col">
                        <div className="card-icon-wrapper-vertical">
                            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-primary-custom/20">
                            <img
                                className="w-full h-full object-cover"
                                alt={`Portrait of ${story.name}`}
                                src={story.image_url || "https://images.unsplash.com/photo-1626447857058-2ba6a8868cb5"}
                                loading="lazy"
                                />
                            </div>
                        </div>
                        <div className="flex-grow text-center">
                           <p className="text-lg text-muted-foreground card-description mb-6 italic leading-relaxed">
                            "{story.quote}"
                          </p>
                        </div>
                        <div className="text-center mt-auto">
                           <h4 className="text-xl font-bold text-primary-custom mb-1"> {/* Added mb-1 */}
                            {story.name}
                          </h4>
                          <div className="flex justify-center mb-4">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 text-accent-color fill-current" />
                            ))}
                          </div>
                          <Link to={`/story/${story.slug}`}>
                            <Button
                              variant="ghost"
                              className="text-primary-custom hover:bg-primary-custom/10 hover:text-primary-custom font-semibold rounded-full"
                            >
                              Read Full Story
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex bg-white/50 hover:bg-white border-primary-custom text-primary-custom" />
              <CarouselNext className="hidden md:flex bg-white/50 hover:bg-white border-primary-custom text-primary-custom" />
            </Carousel>
          </div>
        </section>
      );
    };

    export default SuccessStories;