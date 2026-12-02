import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { FileText, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import DownloadList from '@/components/downloads/DownloadList';
import { fetchDownloads } from '@/service/downloadService';

const DownloadsPage = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadDocs = async () => {
      try {
        setLoading(true);
        const { data } = await fetchDownloads();
        setDocuments(data || []);
      } catch (err) {
        setError("Failed to load documents. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadDocs();
  }, []);

  const filteredDocs = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (doc.description && doc.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (doc.category && doc.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background py-12">
      <Helmet>
        <title>Downloads & Resources | Dzikwa Trust</title>
        <meta name="description" content="Access and download public resources, annual reports, and guides from Dzikwa Trust." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Downloads & Resources
          </h1>
          <p className="text-lg text-muted-foreground">
            Access our annual reports, program guides, policies, and other public documents.
          </p>
        </div>

        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Search documents by title, description or category..."
              className="pl-10 h-12 bg-card text-foreground border-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <DownloadList 
          documents={filteredDocs} 
          loading={loading} 
          error={error} 
          isAdmin={false} 
        />
      </div>
    </div>
  );
};

export default DownloadsPage;