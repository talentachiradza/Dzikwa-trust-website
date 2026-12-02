import { useState, useCallback } from 'react';
import { customSupabaseClient as supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

export const useProgramDownloads = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  const fetchDownloadsForSubtitle = useCallback(async (subtitleSlug) => {
    console.log(`[useProgramDownloads] Fetching downloads for subtitle slug: "${subtitleSlug}"`);
    
    if (!subtitleSlug) {
      console.warn('[useProgramDownloads] No subtitle slug provided.');
      return [];
    }
    
    setLoading(true);
    try {
      // Resolve the subtitle slug to get the IDs. 
      // Using maybeSingle() prevents the PGRST116 error if no rows are found.
      const { data: subtitleData, error: subtitleError } = await supabase
        .from('sub_programs')
        .select('id, program_id, slug')
        .eq('slug', subtitleSlug)
        .maybeSingle();

      if (subtitleError) {
        console.error('[useProgramDownloads] Error fetching sub_program by slug:', subtitleError);
        throw subtitleError;
      }
      
      if (!subtitleData) {
        console.warn(`[useProgramDownloads] No sub_program found in the database matching slug: "${subtitleSlug}". Returning empty downloads.`);
        return [];
      }
      
      console.log(`[useProgramDownloads] Found sub_program ID: ${subtitleData.id} for slug: "${subtitleSlug}"`);

      // Fetch the actual downloads using the resolved subtitle_id
      const { data, error: downloadsError } = await supabase
        .from('program_downloads')
        .select('*')
        .eq('subtitle_id', subtitleData.id)
        .order('created_at', { ascending: false });

      if (downloadsError) {
        console.error('[useProgramDownloads] Error fetching program_downloads:', downloadsError);
        throw downloadsError;
      }
      
      console.log(`[useProgramDownloads] Successfully fetched ${data?.length || 0} downloads.`);
      return data || [];
    } catch (err) {
      console.error('[useProgramDownloads] Catch block error in fetchDownloadsForSubtitle:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDownloadsById = useCallback(async (subtitleId) => {
    if (!subtitleId) return [];
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('program_downloads')
        .select('*')
        .eq('subtitle_id', subtitleId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Error fetching downloads by ID:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadDownloadFile = async ({ programId, subtitleId, file, fileName, fileType, description }) => {
    setLoading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      const filePath = `${programId}/${subtitleId}/${uniqueFileName}`;

      const { error: uploadError } = await supabase.storage
        .from('program-downloads')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('program-downloads')
        .getPublicUrl(filePath);

      const { data, error: dbError } = await supabase
        .from('program_downloads')
        .insert([{
          program_id: programId,
          subtitle_id: subtitleId,
          file_name: fileName,
          file_type: fileType,
          description: description,
          file_url: publicUrlData.publicUrl
        }])
        .select()
        .single();

      if (dbError) throw dbError;
      
      toast({ title: "Success", description: "File uploaded successfully." });
      return data;
    } catch (err) {
      console.error('Upload error:', err);
      toast({ title: "Upload Failed", description: err.message, variant: "destructive" });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteDownloadFile = async (id, fileUrl) => {
    setLoading(true);
    try {
      const urlParts = fileUrl.split('program-downloads/');
      if (urlParts.length > 1) {
        const filePath = urlParts[1];
        await supabase.storage.from('program-downloads').remove([filePath]);
      }

      const { error } = await supabase
        .from('program_downloads')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast({ title: "Deleted", description: "File removed successfully." });
    } catch (err) {
      console.error('Delete error:', err);
      toast({ title: "Deletion Failed", description: err.message, variant: "destructive" });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    fetchDownloadsForSubtitle,
    fetchDownloadsById,
    uploadDownloadFile,
    deleteDownloadFile
  };
};