import React from 'react';
import { AlertCircle, FileText, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import DownloadCard from './DownloadCard';

const DownloadList = ({ documents, loading, error, onRetry, onEdit, onDelete, isAdmin = true }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-primary" />
        <p>Loading documents...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="my-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span>{error}</span>
          {onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry} className="bg-background text-foreground">
              Try Again
            </Button>
          )}
        </AlertDescription>
      </Alert>
    );
  }

  if (!documents || documents.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-muted/30 rounded-lg border border-dashed">
        <FileText className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-1">No documents found</h3>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
          {isAdmin 
            ? "There are no documents uploaded yet. Click 'Add Document' to get started." 
            : "There are currently no documents available for download."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {documents.map((doc) => (
        <DownloadCard 
          key={doc.id} 
          doc={doc} 
          onEdit={onEdit} 
          onDelete={onDelete} 
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
};

export default DownloadList;