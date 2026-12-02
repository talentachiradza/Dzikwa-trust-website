import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { getChildren } from '@/service/serviceApi';
import ChildCard from '@/components/children/ChildCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';
import BackButton from '@/components/ui/BackButton';

const SponsorAChildPage = () => {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchChildren = async () => {
    setLoading(true);
    try {
      const { data, count } = await getChildren({ status: 'Available', search }, { page, limit: 12 });
      setChildren(data);
      setHasMore(data.length === 12); 
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChildren();
  }, [page, search]);

  return (
    <>
      <Helmet>
        <title>Sponsor a Child - Dzikwa Trust</title>
        <meta name="description" content="Change a life today by sponsoring a child. Browse our list of children waiting for your support." />
      </Helmet>

      <div className="min-h-screen bg-gray-50 pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="mb-8">
             <BackButton label="Back to Home" to="/" />
           </div>

           <div className="text-center mb-12">
             <h1 className="text-4xl font-bold text-gray-900 mb-4">Sponsor a Child</h1>
             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
               Your sponsorship provides education, healthcare, and hope. Choose a child below to start a life-changing journey.
             </p>
           </div>

           {/* Search & Filters */}
           <div className="bg-white p-6 rounded-xl shadow-sm mb-10">
              <div className="flex flex-col md:flex-row gap-4">
                 <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input 
                       placeholder="Search by name, location..." 
                       className="pl-10 text-lg py-6"
                       value={search}
                       onChange={(e) => setSearch(e.target.value)}
                    />
                 </div>
                 <Button size="lg" className="bg-primary-custom hover:bg-primary-hover text-white px-8" onClick={() => setPage(1)}>Search</Button>
              </div>
           </div>

           {/* Children Grid */}
           {loading ? (
             <div className="flex justify-center py-20"><Loader2 className="w-12 h-12 animate-spin text-primary-custom" /></div>
           ) : children.length === 0 ? (
             <div className="text-center py-20 text-gray-500 text-lg">No children found matching your criteria.</div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {children.map(child => (
                   <ChildCard key={child.id} child={child} />
                ))}
             </div>
           )}

           {/* Pagination */}
           <div className="mt-12 flex justify-center gap-4">
              <Button variant="outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
              <span className="flex items-center font-medium">Page {page}</span>
              <Button variant="outline" disabled={!hasMore} onClick={() => setPage(p => p + 1)}>Next</Button>
           </div>
        </div>
      </div>
    </>
  );
};

export default SponsorAChildPage;