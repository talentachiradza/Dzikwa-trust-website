import React, { useState, useEffect } from 'react';
import { Loader2, UploadCloud, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ProgramDownloadsAdmin = ({ onSuccess, onCancel }) => {
  const [programs, setPrograms] = useState([]);
  const [subPrograms, setSubPrograms] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  
  const [subtitlesLoading, setSubtitlesLoading] = useState(false);
  const [subtitlesError, setSubtitlesError] = useState(null);
  
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    program_id: '',
    subtitle_id: '',
    file_name: '',
    file_type: 'pdf',
    description: ''
  });
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchPrograms();
  }, []);

  useEffect(() => {
    let isMounted = true;

    const fetchSubPrograms = async (programId) => {
      setSubtitlesLoading(true);
      setSubtitlesError(null);
      console.log('Fetching subtitles for program:', programId);
      
      try {
        const { data, error } = await supabase
          .from('sub_programs')
          .select('*')
          .eq('program_id', programId)
          .order('title');
          
        if (error) throw error;
        
        if (isMounted) {
          console.log('Fetched subtitles:', data);
          setSubPrograms(data || []);
        }
      } catch (error) {
        console.error("Error fetching sub-programs:", error);
        if (isMounted) {
          setSubtitlesError("Failed to load subtitles. Please try again.");
          setSubPrograms([]);
        }
      } finally {
        if (isMounted) {
          setSubtitlesLoading(false);
        }
      }
    };

    if (formData.program_id) {
      fetchSubPrograms(formData.program_id);
    } else {
      setSubPrograms([]);
      setFormData(prev => ({ ...prev, subtitle_id: '' }));
      setSubtitlesError(null);
    }

    return () => {
      isMounted = false;
    };
  }, [formData.program_id]);

  const fetchPrograms = async () => {
    try {
      const { data, error } = await supabase
        .from('core_programs')
        .select('id, title')
        .order('title');
      if (error) throw error;
      setPrograms(data || []);
    } catch (error) {
      console.error("Error fetching programs:", error);
      toast({ title: "Error", description: "Could not load programs.", variant: "destructive" });
    } finally {
      setFetchingData(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      // Auto-fill file name if empty
      if (!formData.file_name) {
        // Remove extension for the display name
        const nameWithoutExt = selectedFile.name.split('.').slice(0, -1).join('.');
        setFormData(prev => ({ ...prev, file_name: nameWithoutExt }));
      }
      
      // Auto-detect type roughly
      const ext = selectedFile.name.split('.').pop().toLowerCase();
      let type = 'other';
      if (['pdf'].includes(ext)) type = 'pdf';
      if (['doc', 'docx'].includes(ext)) type = 'word';
      if (['xls', 'xlsx'].includes(ext)) type = 'excel';
      if (['ppt', 'pptx'].includes(ext)) type = 'powerpoint';
      if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) type = 'image';
      
      setFormData(prev => ({ ...prev, file_type: type }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      toast({ title: "Validation Error", description: "Please select a file to upload.", variant: "destructive" });
      return;
    }
    if (!formData.file_name.trim()) {
      toast({ title: "Validation Error", description: "File name is required.", variant: "destructive" });
      return;
    }
    if (!formData.program_id) {
      toast({ title: "Validation Error", description: "Please select a program.", variant: "destructive" });
      return;
    }
    if (!formData.subtitle_id) {
      toast({ title: "Validation Error", description: "Please select a sub-program.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      // 1. Upload to Storage
      const fileExt = file.name.split('.').pop();
      const safeName = formData.file_name.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
      const filePath = `${safeName}-${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('program-downloads')
        .upload(filePath, file);

      if (uploadError) throw new Error(`Upload failed: ${uploadError.message}`);

      // 2. Get Public URL
      const { data: urlData } = supabase.storage
        .from('program-downloads')
        .getPublicUrl(filePath);

      // 3. Insert Database Record
      const { error: insertError } = await supabase
        .from('program_downloads')
        .insert([{
          program_id: formData.program_id,
          subtitle_id: formData.subtitle_id,
          file_name: formData.file_name,
          file_type: formData.file_type,
          file_url: urlData.publicUrl,
          description: formData.description
        }]);

      if (insertError) {
         // Attempt to cleanup storage if DB insert fails
         await supabase.storage.from('program-downloads').remove([filePath]);
         throw new Error(`Database insert failed: ${insertError.message}`);
      }

      toast({ title: "Success", description: "Resource uploaded successfully." });
      
      // Reset form
      setFormData({
        program_id: '',
        subtitle_id: '',
        file_name: '',
        file_type: 'pdf',
        description: ''
      });
      setFile(null);
      
      if (onSuccess) onSuccess();

    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (fetchingData) {
    return <div className="flex justify-center p-8"><Loader2 className="w-6 h-6 animate-spin text-primary-custom" /></div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="program_id">Program *</Label>
          <Select 
            value={formData.program_id} 
            onValueChange={(value) => handleSelectChange('program_id', value)}
            required
          >
            <SelectTrigger id="program_id" className="w-full">
              <SelectValue placeholder="Select a Program" />
            </SelectTrigger>
            <SelectContent>
              {programs.map(p => (
                <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {formData.program_id && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            <Label htmlFor="subtitle_id">Sub-Program *</Label>
            <p className="text-xs text-gray-500 mb-1">Select the specific program section where this resource will appear</p>
            
            {subtitlesError && (
              <Alert variant="destructive" className="py-2 mb-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs">{subtitlesError}</AlertDescription>
              </Alert>
            )}

            <Select 
              value={formData.subtitle_id} 
              onValueChange={(value) => handleSelectChange('subtitle_id', value)}
              disabled={subtitlesLoading || (!subtitlesLoading && subPrograms.length === 0)}
              required
            >
              <SelectTrigger id="subtitle_id" className="w-full">
                <SelectValue placeholder={
                  subtitlesLoading ? "Loading subtitles..." : 
                  (subPrograms.length === 0 ? "No subtitles available for this program" : "Select a Sub-Program")
                } />
              </SelectTrigger>
              <SelectContent>
                {subPrograms.map(sp => (
                  <SelectItem key={sp.id} value={sp.id}>{sp.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="file">File Upload *</Label>
        <div className="flex items-center gap-4">
          <Input
            id="file"
            type="file"
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png"
          />
          <Label
            htmlFor="file"
            className="flex items-center justify-center gap-2 cursor-pointer border border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-700 h-12 px-4 rounded-md text-sm font-medium transition-colors w-full"
          >
            <UploadCloud className="w-5 h-5" />
            {file ? file.name : 'Click to select file...'}
          </Label>
          {file && (
            <Button type="button" variant="ghost" size="icon" onClick={() => setFile(null)}>
              <X className="w-5 h-5 text-gray-500" />
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="file_name">Display Name *</Label>
          <Input
            id="file_name"
            name="file_name"
            value={formData.file_name}
            onChange={handleChange}
            placeholder="e.g. 2024 Curriculum Guide"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="file_type">File Type</Label>
          <Select 
            value={formData.file_type} 
            onValueChange={(value) => handleSelectChange('file_type', value)}
          >
            <SelectTrigger id="file_type" className="w-full">
              <SelectValue placeholder="Select file type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="word">Word</SelectItem>
              <SelectItem value="excel">Excel</SelectItem>
              <SelectItem value="powerpoint">PowerPoint</SelectItem>
              <SelectItem value="image">Image</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Briefly describe this resource..."
          rows={2}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={loading} className="bg-primary-custom text-white hover:bg-primary-custom/90">
          {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          {loading ? 'Uploading...' : 'Upload Resource'}
        </Button>
      </div>
    </form>
  );
};

export default ProgramDownloadsAdmin;