import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Download, Trash2, RotateCcw, FileJson } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import BackupRestoreModal from './BackupRestoreModal';

const BackupHistoryTable = ({ backups, loading, onDelete, onDownload, onRestore }) => {
  const [selectedBackup, setSelectedBackup] = useState(null);

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Loading backup history...</div>;
  }

  if (!backups?.length) {
    return <div className="p-8 text-center text-muted-foreground">No backups found. Create one to get started.</div>;
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size (KB)</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {backups.map((backup) => (
              <TableRow key={backup.id}>
                <TableCell>{new Date(backup.created_at).toLocaleString()}</TableCell>
                <TableCell className="capitalize">{backup.type}</TableCell>
                <TableCell>{backup.file_size_kb?.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={backup.status === 'Success' ? 'default' : backup.status === 'Restored' ? 'secondary' : 'destructive'}
                    className={backup.status === 'Success' ? 'bg-green-500' : ''}>
                    {backup.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => onDownload(backup.file_path)} title="Download">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedBackup(backup)} title="Restore">
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => onDelete(backup.id, backup.file_path)} title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <BackupRestoreModal 
        isOpen={!!selectedBackup} 
        onClose={() => setSelectedBackup(null)} 
        backup={selectedBackup}
        onRestore={onRestore}
      />
    </>
  );
};

export default BackupHistoryTable;