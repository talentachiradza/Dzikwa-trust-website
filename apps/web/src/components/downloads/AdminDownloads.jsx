import React, { useState, useEffect, useCallback } from 'react';
import { Plus, RefreshCcw, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';
import { 
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, 
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle 
} from "@/components/ui/alert-dialog";
import DownloadList from './DownloadList';
import DownloadForm from './DownloadForm';
import { fetchDownloads, uploadDocument, updateDocument, deleteDocument } from '@/service/downloadService';

const AdminDownloads = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorState, setErrorState] = useState(null);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDoc, setEditingItem] = useState(null);
  
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [docToDelete, setDocToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const { toast } = useToast();

  const loadData = useCallback(async () => {
    setLoading(true);
    setErrorState(null);
    try {
      const { data } = await fetchDownloads();
      setDocuments(data || []);
    } catch (error) {
      setErrorState(error.message || "Failed to load documents");
      toast({ 
        title: "Fetch Error", 
        description: error.message || "Failed to load documents", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleOpenForm = (doc = null) => {
    setEditingItem(doc);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
  };

  const handleFormSubmit = async (formData, file) => {
    if (editingDoc) {
      await updateDocument(
        editingDoc.id, 
        { 
          ...formData, 
          oldFilePath: editingDoc.file_path
        }, 
        file
      );
    } else {
      await uploadDocument(file, formData);
    }
    handleCloseForm();
    await loadData();
  };

  const handleDeleteClick = (doc) => {
    setDocToDelete(doc);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!docToDelete) return;
    setIsDeleting(true);
    try {
      await deleteDocument(docToDelete.id, docToDelete.file_path);
      toast({ title: "Deleted", description: "Document removed successfully." });
      await loadData();
    } catch (error) {
      toast({ title: "Delete Error", description: error.message || "Failed to delete", variant: "destructive" });
    } finally {
      setIsDeleting(false);
      setDeleteConfirmOpen(false);
      setDocToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-card p-6 rounded-xl border shadow-sm gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Downloads & Resources</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage public files, reports, and informational documents.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" onClick={loadData} disabled={loading} className="flex-1 sm:flex-none">
            <RefreshCcw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={() => handleOpenForm()} className="flex-1 sm:flex-none">
            <Plus className="w-4 h-4 mr-2" />
            Add Document
          </Button>
        </div>
      </div>

      <div className="bg-card p-6 rounded-xl border shadow-sm">
        <DownloadList 
          documents={documents} 
          loading={loading} 
          error={errorState}
          onRetry={loadData}
          onEdit={handleOpenForm} 
          onDelete={handleDeleteClick} 
        />
      </div>

      <Dialog open={isFormOpen} onOpenChange={(open) => !open && handleCloseForm()}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle className="text-foreground">{editingDoc ? 'Edit Document' : 'Upload New Document'}</DialogTitle>
            <DialogDescription>
              {editingDoc ? 'Update the document details or replace the existing file.' : 'Fill out the details below and select a file to upload a new resource.'}
            </DialogDescription>
          </DialogHeader>
          {isFormOpen && (
            <DownloadForm 
              initialData={editingDoc} 
              onSubmit={handleFormSubmit} 
              onCancel={handleCloseForm} 
            />
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteConfirmOpen} onOpenChange={(open) => !isDeleting && setDeleteConfirmOpen(open)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">Delete Document</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <span className="font-semibold text-foreground">"{docToDelete?.title}"</span>? This will permanently remove the record and the associated file from storage. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={(e) => {
                e.preventDefault();
                handleConfirmDelete();
              }} 
              disabled={isDeleting} 
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              {isDeleting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {isDeleting ? 'Deleting...' : 'Delete Permanently'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDownloads;