import React from 'react';
import { Download, FileEdit, Trash2, Calendar, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getFileTypeIconComponent } from '@/utils/iconRenderer';
import { format } from 'date-fns';

const DownloadCard = ({ doc, onEdit, onDelete, isAdmin = false }) => {
  const IconComponent = getFileTypeIconComponent(doc.file_type || doc.title) || FileText;

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown size';
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="bg-card p-5 rounded-xl border shadow-sm transition-all hover:shadow-md flex flex-col h-full relative group">
      <div className="flex items-start justify-between mb-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
          <IconComponent className="w-3.5 h-3.5" />
          {doc.category || 'Document'}
        </div>
        
        {isAdmin && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => onEdit(doc)}>
              <FileEdit className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => onDelete(doc)}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2">
        {doc.title}
      </h3>

      {doc.description && (
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
          {doc.description}
        </p>
      )}

      <div className="mt-auto pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex flex-col gap-1">
          {doc.year && (
             <div className="flex items-center gap-1">
               <Calendar className="w-3.5 h-3.5" />
               <span>Year: {doc.year}</span>
             </div>
          )}
          <span>{formatFileSize(doc.file_size)}</span>
        </div>
        
        <Button asChild size="sm" className="gap-1.5">
          <a href={doc.file_url} target="_blank" rel="noopener noreferrer" download>
            <Download className="w-4 h-4" />
            Download
          </a>
        </Button>
      </div>
    </div>
  );
};

export default DownloadCard;