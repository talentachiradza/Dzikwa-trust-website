import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { getChildById } from '@/service/serviceApi';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, MapPin, Calendar, Heart, GraduationCap, Activity, Phone } from 'lucide-react';
import BackButton from '@/components/ui/BackButton';
import { motion } from 'framer-motion';

const ChildDetailPage = () => {
  const { id } = useParams();
  const [child, setChild] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    const fetchChild = async () => {
      try {
        setLoading(true);
        const data = await getChildById(id);
        setChild(data);
        setActivePhoto(data.profile_photo_url);
      } catch (err) {
        setError("Failed to load child profile.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchChild();
  }, [id]);

  if (loading) return <div className="min-h-screen flex justify-center items-center"><Loader2 className="w-10 h-10 animate-spin text-primary-custom" /></div>;
  if (error || !child) return <div className="min-h-screen flex justify-center items-center text-red-500 font-bold text-xl">{error || "Child not found"}</div>;

  return (
    <>
      <Helmet>
        <title>Sponsor {child.full_name} - Dzikwa Trust</title>
      </Helmet>
      
      <div className="min-h-screen bg-gray-50 pb-20 pt-10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BackButton to="/sponsor-a-child" label="Back to Children" className="mb-6" />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
               {/* Left Column: Photos */}
               <div className="lg:col-span-1 space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-white h-96 relative">
                     <img src={activePhoto || "https://placehold.co/600x600"} alt={child.full_name} className="w-full h-full object-cover" />
                     <div className="absolute top-4 right-4">
                       <Badge className="bg-primary-custom text-lg px-3 py-1 shadow-md">{child.sponsorship_status}</Badge>
                     </div>
                  </div>
                  
                  {/* Gallery Thumbs */}
                  {child.gallery && child.gallery.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto pb-2">
                       <img 
                          src={child.profile_photo_url} 
                          onClick={() => setActivePhoto(child.profile_photo_url)}
                          className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${activePhoto === child.profile_photo_url ? 'border-primary-custom' : 'border-transparent'}`} 
                       />
                       {child.gallery.map(photo => (
                          <img 
                            key={photo.id} 
                            src={photo.photo_url} 
                            onClick={() => setActivePhoto(photo.photo_url)}
                            className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${activePhoto === photo.photo_url ? 'border-primary-custom' : 'border-transparent'}`} 
                          />
                       ))}
                    </div>
                  )}

                  <Card className="p-6 bg-white shadow-md">
                     <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Activity className="w-5 h-5 text-red-500" /> Current Needs</h3>
                     <p className="text-gray-700 leading-relaxed">{child.current_needs || "Education support, school supplies, uniform."}</p>
                     
                     <div className="mt-6 pt-6 border-t">
                        <p className="text-sm text-gray-500 mb-1">Monthly Sponsorship</p>
                        <p className="text-3xl font-bold text-primary-custom">${child.monthly_amount || '35'}</p>
                     </div>
                  </Card>
               </div>

               {/* Right Column: Details */}
               <div className="lg:col-span-2 space-y-8">
                  <div>
                     <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{child.full_name}</h1>
                     <div className="flex flex-wrap gap-4 text-gray-600 mb-6">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {child.age} Years Old</span>
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {child.location}</span>
                        <span className="flex items-center gap-1">{child.gender}</span>
                     </div>
                     <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">{child.biography}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <Card className="p-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-primary-custom"><GraduationCap className="w-5 h-5" /> Education</h3>
                        <div className="space-y-2">
                           <p><span className="font-semibold">School:</span> {child.school_details?.school_name || 'N/A'}</p>
                           <p><span className="font-semibold">Grade:</span> {child.school_details?.grade || 'N/A'}</p>
                           <p><span className="font-semibold">Performance:</span> {child.school_details?.performance || 'N/A'}</p>
                        </div>
                     </Card>

                     <Card className="p-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-green-600"><Activity className="w-5 h-5" /> Health & Wellness</h3>
                        <p className="text-gray-700">{child.health_info || "General health is good. No specific conditions reported."}</p>
                     </Card>
                  </div>

                  {/* CTA Section */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-primary-custom/10 p-8 rounded-2xl border border-primary-custom/20 flex flex-col md:flex-row items-center justify-between gap-6"
                  >
                     <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Ready to change a life?</h3>
                        <p className="text-gray-700">Sponsoring {child.full_name.split(' ')[0]} will provide them with a future full of possibilities.</p>
                     </div>
                     
                     {child.sponsorship_status !== 'Sponsored' ? (
                        <Link to={`/sponsor-application/${child.id}`}>
                            <Button size="lg" className="bg-primary-custom hover:bg-primary-hover text-white text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                            Sponsor {child.full_name.split(' ')[0]} <Heart className="ml-2 w-5 h-5 fill-white/20" />
                            </Button>
                        </Link>
                     ) : (
                        <Button size="lg" disabled className="bg-gray-400 text-white text-lg px-8 py-6 rounded-full cursor-not-allowed">
                            Already Sponsored <Heart className="ml-2 w-5 h-5 fill-white" />
                        </Button>
                     )}
                  </motion.div>
               </div>
            </div>
         </div>
      </div>
    </>
  );
};

export default ChildDetailPage;