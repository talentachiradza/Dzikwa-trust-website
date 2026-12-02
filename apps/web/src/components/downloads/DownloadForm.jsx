import React, { useState } from 'react';
import { Loader2, UploadCloud, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const CATEGORIES = [
  'Annual Report',
  'Financial Statement',
  'Policy Document',
  'Program Guide',
  'Newsletter',
  'Certificate',
  'Other'
];

const DownloadForm = ({ initialData, onSubmit, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    category: initialData?.category || CATEGORIES[0],
    year: initialData?.year || new Date().getFullYear().toString()
  });
  const [file, setFile] = useState(null);
  const { toast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!initialData && !file) {
      toast({ title: "Validation Error", description: "Please select a file to upload.", variant: "destructive" });
      return;
    }
    
    if (!formData.title.trim()) {
      toast({ title: "Validation Error", description: "Title is required.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await onSubmit(formData, file);
      toast({ title: "Success", description: `Document ${initialData ? 'updated' : 'uploaded'} successfully.` });
    } catch (error) {
      toast({ title: "Error", description: error.message || "An error occurred.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Document Title *</Label>
        <Input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Annual Report 2023"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="year">Year (Optional)</Label>
        <Input
          id="year"
          name="year"
          type="number"
          value={formData.year}
          onChange={handleChange}
          placeholder="YYYY"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief description of the document..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="file">File {initialData ? '(Leave empty to keep existing)' : '*'}</Label>
        <div className="flex items-center gap-4">
          <Input
            id="file"
            type="file"
            onChange={handleFileChange}
            className="hidden"
          />
          <Label
            htmlFor="file"
            className="flex items-center justify-center gap-2 cursor-pointer border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 rounded-md text-sm font-medium transition-colors w-full"
          >
            <UploadCloud className="w-4 h-4" />
            {file ? file.name : (initialData ? 'Choose new file...' : 'Select file...')}
          </Label>
          {file && (
            <Button type="button" variant="ghost" size="icon" onClick={() => setFile(null)}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          {initialData ? 'Update Document' : 'Upload Document'}
        </Button>
      </div>
    </form>
  );
};

export default DownloadForm;