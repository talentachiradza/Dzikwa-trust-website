import { useContext } from 'react';
import { BackupAuthContext } from '@/contexts/BackupAuthContext';

export const useBackupAuth = () => {
  const context = useContext(BackupAuthContext);
  if (context === undefined) {
    throw new Error('useBackupAuth must be used within a BackupAuthProvider');
  }
  return context;
};