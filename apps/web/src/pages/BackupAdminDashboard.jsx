import React from 'react';
import { Helmet } from 'react-helmet';
import { HardDrive, Database, Server, Clock, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useBackupManagement } from '@/hooks/useBackupManagement';
import BackupHistoryTable from '@/components/backup/BackupHistoryTable';
import BackupScheduleConfig from '@/components/backup/BackupScheduleConfig';

const BackupAdminDashboard = () => {
  const { backups, loading, createBackup, deleteBackup, downloadBackup, restoreBackup, fetchBackupHistory } = useBackupManagement();

  const totalSizeKb = backups.reduce((acc, b) => acc + (b.file_size_kb || 0), 0);
  const totalSizeMb = (totalSizeKb / 1024).toFixed(2);
  const lastBackup = backups.length > 0 ? new Date(backups[0].created_at).toLocaleString() : 'Never';

  return (
    <div className="container mx-auto py-8 px-4">
      <Helmet>
        <title>Backup Management System - Admin</title>
      </Helmet>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Backup Management System</h1>
          <p className="text-muted-foreground mt-1">Manage system backups, restores, and retention policies.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchBackupHistory} disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={() => createBackup('full')} disabled={loading}>
            <Database className="mr-2 h-4 w-4" />
            Create Backup Now
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Backups</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{backups.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSizeMb} MB</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Backup</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-bold truncate" title={lastBackup}>{lastBackup}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Database className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">Healthy</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Backup History</CardTitle>
            </CardHeader>
            <CardContent>
              <BackupHistoryTable 
                backups={backups} 
                loading={loading}
                onDelete={deleteBackup}
                onDownload={downloadBackup}
                onRestore={restoreBackup}
              />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <BackupScheduleConfig />
        </div>
      </div>
    </div>
  );
};

export default BackupAdminDashboard;