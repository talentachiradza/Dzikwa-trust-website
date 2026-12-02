import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useNotification } from '@/hooks/useNotification';

const ImageUploader = ({ label, value, onChange, bucket = 'programs-images', folder = 'misc' }) => {
  const [uploading, setUploading] = useState(false);
  const notification = useNotification();

  const handleUpload = async (event) => {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) {
        return;
      }
      const file = event.target.files[0];
      
      if (file.size > 5 * 1024 * 1024) {
        notification.error('Upload Failed', 'File size must be less than 5MB');
        setUploading(false);
        return;
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      // Upload to Supabase
      // Note: If bucket doesn't exist, this will fail. We assume 'programs-images' exists.
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false
        });

      if (uploadError) {
        console.error("Supabase Storage Error:", uploadError);
        throw new Error(uploadError.message || "Failed to upload to storage");
      }

      const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
      
      if (!data || !data.publicUrl) {
          throw new Error("Could not retrieve public URL");
      }

      onChange(data.publicUrl);
      notification.success('Success', 'Image uploaded successfully');
    } catch (error) {
      console.error('Error uploading image:', error);
      notification.error('Upload Error', error.message || 'Failed to upload image');
    } finally {
      setUploading(false);
      // Reset file input
      event.target.value = '';
    }
  };

  const handleRemove = () => {
    onChange('');
  };

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}
      <div className="flex items-center gap-4">
        {value ? (
          <div className="relative group w-32 h-32 border rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
            <div className="w-32 h-32 border border-dashed rounded-md bg-gray-50 flex items-center justify-center text-gray-400 flex-shrink-0">
                <ImageIcon className="w-8 h-8" />
            </div>
        )}
        
        <div>
            <Button
              type="button"
              variant="secondary"
              disabled={uploading}
              className="relative overflow-hidden cursor-pointer"
            >
              {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
              {uploading ? 'Uploading...' : (value ? 'Change Image' : 'Upload Image')}
              <input
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                accept="image/*"
                onChange={handleUpload}
                disabled={uploading}
              />
            </Button>
            <p className="text-xs text-muted-foreground mt-2">Max size: 5MB. Formats: JPG, PNG, WEBP.</p>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;