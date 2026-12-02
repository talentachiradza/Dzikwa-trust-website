import React, { useState, useMemo, useEffect } from "react";
import { Helmet } from "react-helmet";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, PlayCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactPlayer from "react-player";
import { getGalleryItems } from "@/service/serviceApi.js";

const categories = ["All", "Education", "Environment", "Empowerment", "Sports", "Wellbeing", "Arts & Culture"];

const GalleryPage = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getGalleryItems();
        setGalleryItems(data || []);
      } catch (err) {
        console.error("Failed to fetch gallery items:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filteredItems = useMemo(() => {
    const lowerTerm = searchTerm.toLowerCase();
    return galleryItems.filter(item => {
      const matchesCategory = activeFilter === "All" || item.category === activeFilter;
      const matchesSearch = (item.title?.toLowerCase().includes(lowerTerm)) || (item.category?.toLowerCase().includes(lowerTerm));
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchTerm, galleryItems]);

  const getThumbnail = (item) => {
    if (item.media_type === "image") return item.image_url;
    try {
      if (!item.video_url) return "https://images.unsplash.com/photo-1611162617213-6d22e4053d75";
      const url = new URL(item.video_url);
      if (url.hostname.includes("youtube.com") || url.hostname === "youtu.be") {
        const id = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
        return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
      }
    } catch {
      return "https://images.unsplash.com/photo-1611162617213-6d22e4053d75";
    }
    return item.image_url;
  };

  return (
    <>
      <Helmet>
        <title>Gallery - Dzikwa Trust</title>
      </Helmet>
      <section className="relative py-32 bg-cover bg-center" style={{ backgroundImage: "url('https://i.imgur.com/8b0rPJ0.jpg')" }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Our Gallery</h1>
          <p className="text-xl">A visual story of hope, empowerment, and transformation.</p>
        </div>
      </section>

      <div className="py-20 bg-light-custom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                <div className="relative w-full md:max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input type="text" placeholder="Search gallery..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-12 pr-4 py-3 border rounded-full w-full shadow-sm focus:ring-2 focus:ring-primary-custom" />
                </div>
                <div className="bg-white p-1.5 rounded-full shadow-sm flex items-center space-x-1 overflow-x-auto">
                    {categories.map(cat => (
                        <Button key={cat} variant={activeFilter === cat ? 'secondary' : 'ghost'} onClick={() => setActiveFilter(cat)} className="rounded-full flex-shrink-0">{cat}</Button>
                    ))}
                </div>
            </div>

          {loading ? (
            <div className="flex justify-center items-center h-64"><Loader2 className="w-10 h-10 animate-spin text-primary-custom" /></div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              <AnimatePresence>
                {filteredItems.length > 0 ? filteredItems.map((item) => (
                  <motion.div 
                    layout 
                    key={item.id} 
                    className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md aspect-square" 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    exit={{ opacity: 0, scale: 0.9 }} 
                    onClick={() => setSelectedItem(item)}
                  >
                    <img 
                      src={getThumbnail(item)} 
                      alt={item.alt_text} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      loading="lazy" 
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        {item.media_type === "video" && <PlayCircle className="text-white" size={48} />}
                    </div>
                    <div className="absolute bottom-0 left-0 p-3 bg-gradient-to-t from-black/70 to-transparent w-full">
                        <p className="text-white font-semibold text-sm mb-1 truncate">{item.title}</p> {/* Added mb-1 */}
                    </div>
                  </motion.div>
                )) : (
                  <div className="col-span-full text-center py-8 text-gray-600">
                    <h3 className="text-2xl font-semibold">No Items Found</h3>
                    <p className="mt-2">Try adjusting your search or filter.</p> {/* Added mt-2 */}
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence>
      {selectedItem && (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4" 
            onClick={() => setSelectedItem(null)}
        >
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-4xl w-full bg-black rounded-lg shadow-2xl overflow-hidden" 
            onClick={(e) => e.stopPropagation()}
          >
            {selectedItem.media_type === "image" ? (
              <img src={selectedItem.image_url} alt={selectedItem.alt_text} className="w-full h-auto max-h-[90vh] object-contain mx-auto" />
            ) : (
              <div className="aspect-w-16 aspect-h-9">
                <ReactPlayer url={selectedItem.video_url} width="100%" height="100%" controls playing />
              </div>
            )}
            <Button onClick={() => setSelectedItem(null)} variant="ghost" size="icon" className="absolute top-2 right-2 text-white hover:bg-white/20 rounded-full z-10">
              <X size={28} />
            </Button>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
};

export default GalleryPage;