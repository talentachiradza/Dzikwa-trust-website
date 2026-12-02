import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useBackupAuth } from '@/hooks/useBackupAuth';
import { Loader2 } from 'lucide-react';

const BackupSystemRoute = () => {
    const { user, loading } = useBackupAuth();

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">
                <Loader2 className="w-16 h-16 animate-spin text-primary-custom" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/backup-system/login" replace />;
    }

    return <Outlet />;
};

export default BackupSystemRoute;