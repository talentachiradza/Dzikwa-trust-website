import React, { useEffect, useState } from 'react';
import { useProgramDownloads } from '@/hooks/useProgramDownloads';
import { getFileTypeIcon } from '@/utils/fileValidation';
import { getFileTypeIconComponent } from '@/utils/iconRenderer';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DownloadsSection = ({ programSlug }) => {
  const { fetchDownloadsForSubtitle, loading } = useProgramDownloads();
  const [downloads, setDownloads] = useState([]);

  useEffect(() => {
    const loadDownloads = async () => {
      if (programSlug) {
        const data = await fetchDownloadsForSubtitle(programSlug);
        setDownloads(data);
      }
    };
    loadDownloads();
  }, [programSlug, fetchDownloadsForSubtitle]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!downloads || downloads.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Resources & Downloads
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Access documents, certificates, and guides related to this program.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {downloads.map((item) => {
            const iconName = getFileTypeIcon(item.file_type || item.file_name);
            const IconComponent = getFileTypeIconComponent(iconName);
            
            return (
              <div 
                key={item.id} 
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md hover:-translate-y-1 flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    item.file_type === 'Certificate' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300' :
                    item.file_type === 'Guide' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                  }`}>
                    <IconComponent className="w-3.5 h-3.5" />
                    {item.file_type || 'Document'}
                  </div>
                </div>
                
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {item.file_name}
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 flex-grow line-clamp-3">
                  {item.description || "No description provided."}
                </p>
                
                <Button 
                  asChild
                  className="w-full flex items-center justify-center gap-2"
                >
                  <a href={item.file_url} target="_blank" rel="noopener noreferrer" download>
                    <Download className="w-4 h-4" />
                    Download File
                  </a>
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DownloadsSection;