import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertTriangle, Loader2 } from 'lucide-react';

const BackupRestoreModal = ({ isOpen, onClose, backup, onRestore }) => {
  const [confirmed, setConfirmed] = useState(false);
  const [restoring, setRestoring] = useState(false);

  const handleRestore = async () => {
    setRestoring(true);
    try {
      await onRestore(backup.file_path);
      onClose();
    } finally {
      setRestoring(false);
      setConfirmed(false);
    }
  };

  if (!backup) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center text-destructive">
            <AlertTriangle className="mr-2 h-5 w-5" />
            System Restore Warning
          </DialogTitle>
          <DialogDescription>
            You are about to restore the system from backup <strong>{backup.file_path}</strong> created on {new Date(backup.created_at).toLocaleString()}.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-muted-foreground mb-4">
            This action will overwrite current database records and files. Current active sessions may be interrupted. This action cannot be undone unless you create a new backup right now.
          </p>
          <div className="flex items-center space-x-2">
            <Checkbox id="confirm-restore" checked={confirmed} onCheckedChange={setConfirmed} />
            <label htmlFor="confirm-restore" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              I understand the risks and want to proceed with the restoration.
            </label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={restoring}>Cancel</Button>
          <Button variant="destructive" onClick={handleRestore} disabled={!confirmed || restoring}>
            {restoring ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Restoring...</> : 'Restore System'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BackupRestoreModal;