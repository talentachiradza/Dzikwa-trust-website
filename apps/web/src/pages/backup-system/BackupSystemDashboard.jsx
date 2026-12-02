import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { getBackupLogs, getDocuments } from '@/service/serviceApi.js';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import {
    CheckCircle, AlertTriangle, HardDrive, Download, Upload, Server, History, Settings, FileText,
    Users, RefreshCw, Loader2, Clock, CalendarClock, ShieldCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MODULES_CONFIG } from '@/data/backupModules.jsx';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon, color, loading }) => (
    <motion.div whileHover={{ y: -5 }} className={`bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border-l-4 ${color}`}>
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                {loading ? <Loader2 className="w-6 h-6 animate-spin mt-1" /> : <p className="text-3xl font-bold text-dark-custom dark:text-light-custom">{value}</p>}
            </div>
            <div className={`p-3 rounded-full ${color.replace('border-', 'bg-').replace('-500', '-100')} dark:${color.replace('border-', 'bg-').replace('-500', '-900/50')}`}>
                {icon}
            </div>
        </div>
    </motion.div>
);

const BackupSystemDashboard = () => {
    const { toast } = useToast();
    const [stats, setStats] = useState({ total: 0, success: 0, failed: 0, storage: 0, documents: 0 });
    const [backupHistory, setBackupHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState(new Date());

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const logs = await getBackupLogs();
            const { data: docs } = await getDocuments({ limit: 1 }); // Just need count
            
            setBackupHistory(logs);
            const total = logs.length;
            const success = logs.filter(l => l.status === 'success').length;
            const storage = logs.reduce((acc, l) => acc + (Number(l.file_size_kb) || 0), 0);

            setStats({
                total,
                success,
                failed: total - success,
                storage: storage / 1024, // to MB
                documents: docs.length, // Placeholder, need total count
            });
            setLastUpdated(new Date());

        } catch (error) {
            toast({ variant: 'destructive', title: 'Failed to fetch dashboard data', description: error.message });
        } finally {
            setLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 2 * 60 * 1000); // Auto-refresh every 2 minutes
        return () => clearInterval(interval);
    }, [fetchData]);
    
    const formatBytes = (bytes, decimals = 2) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    };
    
    const chartData = backupHistory.reduce((acc, log) => {
        const date = new Date(log.created_at).toISOString().split('T')[0];
        if (!acc[date]) acc[date] = { date, backups: 0, success: 0 };
        acc[date].backups++;
        if (log.status === 'success') acc[date].success++;
        return acc;
    }, {});
    const lineChartData = Object.values(chartData).sort((a,b) => new Date(a.date) - new Date(b.date));
    const areaChartData = lineChartData.map(d => ({ ...d, rate: d.backups > 0 ? (d.success / d.backups) * 100 : 0 }));
    
    const pieChartData = MODULES_CONFIG.map(module => ({
        name: module.name,
        value: backupHistory.filter(log => log.tables_backed_up && log.tables_backed_up.some(table => module.tables.includes(table)))
                           .reduce((sum, log) => sum + (Number(log.file_size_kb) || 0), 0)
    })).filter(d => d.value > 0);
    const PIE_COLORS = ['#05636d', '#078a99', '#2d5f3f', '#f39c12', '#ef4444', '#8b5cf6', '#ec4899'];


    const ModuleStatusItem = ({ module }) => {
        const lastBackup = backupHistory
            .filter(log => log.tables_backed_up && log.tables_backed_up.some(table => module.tables.includes(table)))
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];

        let status = { text: 'Critical', color: 'text-red-500', icon: <AlertTriangle className="w-4 h-4"/> };
        if (lastBackup) {
            const hours = (new Date() - new Date(lastBackup.created_at)) / 36e5;
            if (hours <= 24) status = { text: 'Healthy', color: 'text-green-500', icon: <CheckCircle className="w-4 h-4"/> };
            else if (hours <= 72) status = { text: 'Warning', color: 'text-yellow-500', icon: <AlertTriangle className="w-4 h-4"/> };
        }

        return (
            <Link to="/backup-system/modules" className="block hover:bg-gray-50 dark:hover:bg-gray-700/50 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="mr-3">{module.icon}</div>
                        <div>
                            <p className="font-semibold text-dark-custom dark:text-light-custom">{module.name}</p>
                             <p className={`text-xs font-bold flex items-center gap-1 ${status.color}`}>{status.icon} {status.text}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            {lastBackup ? formatBytes((lastBackup.file_size_kb || 0) * 1024) : 'N/A'}
                        </p>
                        <p className="text-xs text-gray-400">
                            {lastBackup ? new Date(lastBackup.created_at).toLocaleDateString() : 'Never'}
                        </p>
                    </div>
                </div>
            </Link>
        )
    };


    return (
        <>
            <Helmet>
                <title>Dashboard - Backup System</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="p-4 sm:p-6 lg:p-8">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-dark-custom dark:text-light-custom">Summary Dashboard</h1>
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                           <p>Last updated: {lastUpdated.toLocaleTimeString()}</p>
                           <Button variant="ghost" size="icon" onClick={() => fetchData()} disabled={loading} className="ml-2">
                               {loading ? <Loader2 className="w-4 h-4 animate-spin"/> : <RefreshCw className="w-4 h-4"/>}
                           </Button>
                        </div>
                    </div>
                </header>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                   <StatCard title="Total Backups" value={stats.total} icon={<HardDrive className="w-6 h-6"/>} color="border-blue-500" loading={loading} />
                   <StatCard title="Successful" value={stats.success} icon={<CheckCircle className="w-6 h-6"/>} color="border-green-500" loading={loading} />
                   <StatCard title="Failed" value={stats.failed} icon={<AlertTriangle className="w-6 h-6"/>} color="border-red-500" loading={loading} />
                   <StatCard title="Storage Used" value={formatBytes(stats.storage * 1024 * 1024)} icon={<Server className="w-6 h-6"/>} color="border-indigo-500" loading={loading} />
                </div>
                
                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Charts */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                             <h3 className="text-lg font-semibold mb-4">Backup Frequency (Last 30 Days)</h3>
                             <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={lineChartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="backups" stroke="#05636d" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                                <h3 className="text-lg font-semibold mb-4">Storage by Module</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie data={pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                            {pieChartData.map((entry, index) => <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />)}
                                        </Pie>
                                        <Tooltip formatter={(value) => formatBytes(value * 1024)} />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                             <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                                <h3 className="text-lg font-semibold mb-4">Success Rate (Last 30 Days)</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={areaChartData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="date" />
                                        <YAxis unit="%" />
                                        <Tooltip />
                                        <Area type="monotone" dataKey="rate" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                         {/* Quick Actions */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                             <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                 <Button asChild className="h-20 flex-col gap-1"><Link to="/backup-system/modules"><HardDrive/>Modules</Link></Button>
                                 <Button asChild className="h-20 flex-col gap-1"><Link to="/backup-system/uploads"><Upload/>Upload</Link></Button>
                                 <Button asChild className="h-20 flex-col gap-1"><Link to="/backup-system/documents"><FileText/>Documents</Link></Button>
                                 <Button asChild className="h-20 flex-col gap-1"><Link to="/backup-system/settings"><Settings/>Settings</Link></Button>
                             </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                             <h3 className="text-lg font-semibold mb-4 flex items-center"><ShieldCheck className="w-5 h-5 mr-2 text-primary-custom"/> Module Status</h3>
                             <div className="space-y-2 max-h-96 overflow-y-auto">
                                {MODULES_CONFIG.map(module => <ModuleStatusItem key={module.name} module={module}/>)}
                             </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                            <h3 className="text-lg font-semibold mb-4 flex items-center"><History className="w-5 h-5 mr-2 text-primary-custom"/> Recent Activity</h3>
                            <ul className="space-y-4 max-h-96 overflow-y-auto">
                                {backupHistory.slice(0, 10).map(log => (
                                    <li key={log.id} className="flex items-start">
                                        <div className={`mt-1 mr-3 ${log.status === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                                            {log.status === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Backup {log.status}</p>
                                            <p className="text-xs text-gray-500">{new Date(log.created_at).toLocaleString()}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};

export default BackupSystemDashboard;