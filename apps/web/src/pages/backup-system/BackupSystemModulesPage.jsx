import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { triggerBackup, getBackupLogs } from '@/service/serviceApi.js';
import { Server, Loader2 } from 'lucide-react';
import { MODULES_CONFIG, getAllModuleTables } from '@/data/backupModules.jsx';
import ModuleBackupCard from '@/components/backup-system/ModuleBackupCard.jsx';

const BackupSystemModulesPage = () => {
    const { toast } = useToast();
    const [loading, setLoading] = useState({});
    const [backupHistory, setBackupHistory] = useState([]);
    const [isHistoryLoading, setIsHistoryLoading] = useState(true);

    const fetchHistory = useCallback(async () => {
        setIsHistoryLoading(true);
        try {
            const logs = await getBackupLogs();
            setBackupHistory(logs);
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Failed to fetch backup history',
                description: error.message,
            });
        } finally {
            setIsHistoryLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    const handleBackup = async (moduleName) => {
        setLoading(prev => ({ ...prev, [moduleName]: true }));
        try {
            const tablesToBackup = moduleName === 'all' 
                ? getAllModuleTables() 
                : MODULES_CONFIG.find(m => m.name === moduleName)?.tables || [];

            if (tablesToBackup.length === 0) {
                throw new Error(`No tables defined for module: ${moduleName}`);
            }

            await triggerBackup(tablesToBackup);
            toast({
                title: '✅ Backup Successful!',
                description: `Backed up ${moduleName === 'all' ? 'all modules' : moduleName}.`,
            });
            fetchHistory();
        } catch (error) {
            toast({
                variant: 'destructive',
                title: '🚨 Backup Failed',
                description: error.message,
            });
        } finally {
            setLoading(prev => ({ ...prev, [moduleName]: false }));
        }
    };
    
    const findLastBackupForModule = (module) => {
        const moduleTablesSet = new Set(module.tables);
        return backupHistory
            .filter(log => log.tables_backed_up && log.tables_backed_up.some(table => moduleTablesSet.has(table)))
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
    };

    return (
        <>
            <Helmet>
                <title>All Modules - Backup System</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="p-4 sm:p-6 lg:p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-7xl mx-auto"
                >
                    <header className="mb-8">
                        <h1 className="text-3xl font-bold text-dark-custom dark:text-light-custom">All Backup Modules</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Manage backups for individual system modules.
                        </p>
                    </header>
                    
                    <div className="mb-12 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border-2 border-primary-custom">
                        <div className="flex items-center mb-4">
                            <div className="p-3 bg-primary-custom/10 rounded-full mr-4">
                                <Server className="w-8 h-8 text-primary-custom" />
                            </div>
                            <h3 className="text-xl font-semibold text-dark-custom dark:text-light-custom">Full System Backup</h3>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 flex-grow mb-6">Create an immediate backup of all system modules and data tables.</p>
                        <Button onClick={() => handleBackup('all')} className="w-full sm:w-auto bg-primary-custom hover:bg-primary-custom/90" disabled={loading['all']}>
                            {loading['all'] ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Server className="mr-2 h-4 w-4" />}
                            {loading['all'] ? 'Backing Up All Modules...' : 'Start Full System Backup'}
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MODULES_CONFIG.map(module => (
                            <ModuleBackupCard 
                                key={module.name} 
                                module={module} 
                                onBackup={handleBackup} 
                                loading={loading[module.name] || isHistoryLoading}
                                lastBackup={findLastBackupForModule(module)}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </>
    );
};

export default BackupSystemModulesPage;