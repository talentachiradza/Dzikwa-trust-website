import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

export const useBackupManagement = () => {
  const [backups, setBackups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  const fetchBackupHistory = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('backup_logs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBackups(data || []);
    } catch (err) {
      setError(err.message);
      toast({ variant: 'destructive', title: 'Error fetching backups', description: err.message });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const createBackup = useCallback(async (type = 'full') => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('backup-database', {
        body: { backup_type: type }
      });
      if (error) throw error;
      toast({ title: 'Backup Created', description: `Successfully created ${type} backup.` });
      await fetchBackupHistory();
      return data;
    } catch (err) {
      toast({ variant: 'destructive', title: 'Backup Failed', description: err.message });
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchBackupHistory, toast]);

  const deleteBackup = useCallback(async (id, filePath) => {
    try {
      if (filePath) {
        await supabase.storage.from('backups').remove([filePath]);
      }
      const { error } = await supabase.from('backup_logs').delete().eq('id', id);
      if (error) throw error;
      toast({ title: 'Backup Deleted' });
      await fetchBackupHistory();
    } catch (err) {
      toast({ variant: 'destructive', title: 'Delete Failed', description: err.message });
    }
  }, [fetchBackupHistory, toast]);

  const downloadBackup = useCallback(async (filePath) => {
    try {
      const { data, error } = await supabase.storage.from('backups').createSignedUrl(filePath, 60);
      if (error) throw error;
      window.open(data.signedUrl, '_blank');
    } catch (err) {
      toast({ variant: 'destructive', title: 'Download Failed', description: err.message });
    }
  }, [toast]);

  const restoreBackup = useCallback(async (filePath) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('restore-backup', {
        body: { backup_file_path: filePath }
      });
      if (error) throw error;
      toast({ title: 'Restore Completed', description: 'Database and files successfully restored.' });
      await fetchBackupHistory();
      return data;
    } catch (err) {
      toast({ variant: 'destructive', title: 'Restore Failed', description: err.message });
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchBackupHistory, toast]);

  useEffect(() => {
    fetchBackupHistory();
  }, [fetchBackupHistory]);

  return {
    backups,
    loading,
    error,
    fetchBackupHistory,
    createBackup,
    deleteBackup,
    downloadBackup,
    restoreBackup
  };
};