import React, { useState, useEffect } from 'react';
import { Loader2, Download, Trash2, FileText, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ProgramResourcesList = ({ refreshTrigger }) => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    loadResources();
  }, [refreshTrigger]);

  const loadResources = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('program_downloads')
        .select(`
          *,
          core_programs(title),
          sub_programs(title)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setResources(data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load program resources.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, fileUrl) => {
    if (!window.confirm('Are you sure you want to delete this resource? This cannot be undone.')) return;

    try {
      // Extract file path from URL if possible to delete from storage
      if (fileUrl) {
        const urlParts = fileUrl.split('/');
        const filePath = urlParts[urlParts.length - 1];
        if (filePath) {
           await supabase.storage.from('program-downloads').remove([filePath]);
        }
      }

      const { error } = await supabase
        .from('program_downloads')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({ title: "Success", description: "Resource deleted successfully." });
      loadResources();
    } catch (err) {
      toast({
        title: "Delete Error",
        description: err.message || "Failed to delete resource.",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary-custom" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="my-4">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (resources.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <FileText className="w-12 h-12 mx-auto text-gray-400 mb-3" />
        <h3 className="text-lg font-medium text-gray-900">No resources found</h3>
        <p className="text-gray-500 text-sm mt-1">Upload a resource to attach it to a program.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-6 py-3 font-medium">File Name</th>
            <th className="px-6 py-3 font-medium">Type</th>
            <th className="px-6 py-3 font-medium">Program Context</th>
            <th className="px-6 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {resources.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 font-medium text-gray-900 max-w-[200px] truncate" title={item.file_name}>
                {item.file_name}
              </td>
              <td className="px-6 py-4 text-gray-500 uppercase text-xs font-semibold">
                {item.file_type}
              </td>
              <td className="px-6 py-4 text-gray-700">
                <span className="block font-medium">{item.core_programs?.title || '-'}</span>
                {item.sub_programs?.title && (
                  <span className="block text-xs text-gray-500 mt-0.5">↳ {item.sub_programs.title}</span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" asChild className="h-8">
                    <a href={item.file_url} target="_blank" rel="noopener noreferrer">
                      <Download className="w-4 h-4 mr-1" /> Download
                    </a>
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleDelete(item.id, item.file_url)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProgramResourcesList;