import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { getBackupLogs } from '@/service/serviceApi.js';
import { Loader2, CheckCircle, AlertTriangle, Download, Server, Clock, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MODULES_CONFIG } from '@/data/backupModules.jsx';

const BackupHistoryPage = () => {
    const { toast } = useToast();
    const location = useLocation();
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ status: 'all', module: 'all' });

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const moduleFromQuery = queryParams.get('module');
        if (moduleFromQuery) {
            setFilters(prev => ({ ...prev, module: moduleFromQuery }));
        }
    }, [location.search]);

    useEffect(() => {
        const fetchLogs = async () => {
            setLoading(true);
            try {
                const data = await getBackupLogs();
                setLogs(data || []);
            } catch (error) {
                toast({ variant: 'destructive', title: 'Failed to fetch logs', description: error.message });
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, [toast]);

    const filteredLogs = useMemo(() => {
        return logs.filter(log => {
            const statusMatch = filters.status === 'all' || log.status === filters.status;
            const moduleMatch = filters.module === 'all' || (log.tables_backed_up && log.tables_backed_up.some(table => 
                MODULES_CONFIG.find(m => m.name === filters.module)?.tables.includes(table)
            ));
            return statusMatch && moduleMatch;
        });
    }, [logs, filters]);

    const formatBytes = (bytes, decimals = 2) => {
        if (!bytes || bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    };

    return (
        <>
            <Helmet>
                <title>Backup History - Backup System</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="p-4 sm:p-6 lg:p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-7xl mx-auto"
                >
                    <header className="mb-8">
                        <h1 className="text-3xl font-bold text-dark-custom dark:text-light-custom">Backup History</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">Review the log of all backup activities.</p>
                    </header>

                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div className="flex items-center font-semibold"><Filter className="w-5 h-5 mr-2 text-primary-custom"/>Filters</div>
                        <select value={filters.status} onChange={e => setFilters(f => ({...f, status: e.target.value}))} className="h-10 border-gray-300 rounded-md">
                            <option value="all">All Statuses</option>
                            <option value="success">Success</option>
                            <option value="failed">Failed</option>
                        </select>
                        <select value={filters.module} onChange={e => setFilters(f => ({...f, module: e.target.value}))} className="h-10 border-gray-300 rounded-md">
                            <option value="all">All Modules</option>
                            {MODULES_CONFIG.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
                        </select>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Status</th>
                                        <th scope="col" className="px-6 py-3">Date & Time</th>
                                        <th scope="col" className="px-6 py-3">Type</th>
                                        <th scope="col" className="px-6 py-3">File Size</th>
                                        <th scope="col" className="px-6 py-3">Notes</th>
                                        <th scope="col" className="px-6 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr><td colSpan="6" className="text-center p-8"><Loader2 className="w-8 h-8 animate-spin mx-auto text-primary-custom" /></td></tr>
                                    ) : filteredLogs.length === 0 ? (
                                        <tr><td colSpan="6" className="text-center p-8">No logs found for the selected filters.</td></tr>
                                    ) : (
                                        filteredLogs.map(log => (
                                            <tr key={log.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                                <td className="px-6 py-4">
                                                    <span className={`flex items-center font-semibold ${log.status === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                                                        {log.status === 'success' ? <CheckCircle className="w-4 h-4 mr-2" /> : <AlertTriangle className="w-4 h-4 mr-2" />}
                                                        {log.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{new Date(log.created_at).toLocaleString()}</td>
                                                <td className="px-6 py-4">{log.type}</td>
                                                <td className="px-6 py-4">{formatBytes(log.file_size_kb * 1024)}</td>
                                                <td className="px-6 py-4 truncate max-w-xs">{log.notes || 'N/A'}</td>
                                                <td className="px-6 py-4">
                                                    <Button asChild variant="ghost" size="icon" disabled={!log.file_path}>
                                                        <a href={log.file_path} target="_blank" rel="noopener noreferrer"><Download className="w-4 h-4" /></a>
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    );
};

export default BackupHistoryPage;