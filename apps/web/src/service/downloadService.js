import { supabase } from '@/lib/customSupabaseClient';

export const fetchDownloads = async () => {
  const { data, error } = await supabase
    .from('downloads')
    .select('*')
    .order('created_at', { ascending: false });
    
  if (error) throw error;
  return { data };
};

export const uploadDocument = async (file, formData) => {
  try {
    let fileUrl = '';
    let filePath = '';
    let fileSize = 0;
    let fileType = '';

    if (file) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      filePath = `${fileName}`;
      fileSize = file.size;
      fileType = file.type;

      const { error: uploadError } = await supabase.storage
        .from('downloads')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('downloads')
        .getPublicUrl(filePath);

      fileUrl = urlData.publicUrl;
    }

    const { data, error } = await supabase
      .from('downloads')
      .insert([
        {
          title: formData.title,
          description: formData.description,
          category: formData.category,
          year: formData.year ? parseInt(formData.year) : null,
          file_url: fileUrl,
          file_path: filePath,
          file_size: fileSize,
          file_type: fileType,
        }
      ])
      .select();

    if (error) throw error;
    return { data };
  } catch (error) {
    throw error;
  }
};

export const updateDocument = async (id, formData, file) => {
  try {
    let updates = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      year: formData.year ? parseInt(formData.year) : null,
      updated_at: new Date().toISOString(),
    };

    if (file) {
      if (formData.oldFilePath) {
        await supabase.storage.from('downloads').remove([formData.oldFilePath]);
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('downloads')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('downloads')
        .getPublicUrl(filePath);

      updates.file_url = urlData.publicUrl;
      updates.file_path = filePath;
      updates.file_size = file.size;
      updates.file_type = file.type;
    }

    const { data, error } = await supabase
      .from('downloads')
      .update(updates)
      .eq('id', id)
      .select();

    if (error) throw error;
    return { data };
  } catch (error) {
    throw error;
  }
};

export const deleteDocument = async (id, filePath) => {
  try {
    if (filePath) {
      await supabase.storage.from('downloads').remove([filePath]);
    }

    const { error } = await supabase
      .from('downloads')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (error) {
    throw error;
  }
};