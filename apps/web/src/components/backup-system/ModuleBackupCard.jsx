import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { UploadCloud, Loader2, CheckCircle, AlertTriangle, Clock, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const ModuleBackupCard = ({ module, onBackup, loading, lastBackup }) => {
  const getStatusStyles = () => {
    if (!lastBackup) {
      return {
        borderColor: 'border-gray-300 dark:border-gray-600',
        statusText: 'Never backed up',
        statusColor: 'text-gray-500',
        statusIcon: <Clock className="w-4 h-4 mr-1" />,
      };
    }
    const hoursSinceBackup = (new Date() - new Date(lastBackup.created_at)) / (1000 * 60 * 60);
    if (hoursSinceBackup <= 24) {
      return {
        borderColor: 'border-green-500',
        statusText: 'Healthy',
        statusColor: 'text-green-500',
        statusIcon: <CheckCircle className="w-4 h-4 mr-1" />,
      };
    }
    if (hoursSinceBackup <= 72) {
      return {
        borderColor: 'border-yellow-500',
        statusText: 'Attention',
        statusColor: 'text-yellow-500',
        statusIcon: <AlertTriangle className="w-4 h-4 mr-1" />,
      };
    }
    return {
      borderColor: 'border-red-500',
      statusText: 'Critical',
      statusColor: 'text-red-500',
      statusIcon: <AlertTriangle className="w-4 h-4 mr-1" />,
    };
  };

  const { borderColor, statusText, statusColor, statusIcon } = getStatusStyles();

  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.05)" }}
      className={`bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col justify-between border-2 ${borderColor} transition-colors duration-300`}
    >
      <div>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full mr-4">
              {module.icon}
            </div>
            <h3 className="text-lg font-bold text-dark-custom dark:text-light-custom">{module.name}</h3>
          </div>
          {module.badge && <Badge variant="destructive">{module.badge}</Badge>}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 min-h-[40px]">{module.description}</p>
        
        <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400 mb-5">
          <div className="flex items-center justify-between">
            <span>Status:</span>
            <span className={`font-semibold flex items-center ${statusColor}`}>
              {statusIcon}
              {statusText}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Last Backup:</span>
            <span className="font-semibold">{lastBackup ? new Date(lastBackup.created_at).toLocaleDateString() : 'N/A'}</span>
          </div>
           <div className="flex items-center justify-between">
            <span>Tables:</span>
            <span className="font-semibold">{module.tables.length}</span>
          </div>
        </div>
      </div>
      <div className="flex space-x-2 mt-auto">
        <Button onClick={() => onBackup(module.name)} disabled={loading} className="w-full bg-primary-custom hover:bg-primary-custom/90">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
          {loading ? 'In Progress...' : 'Backup Now'}
        </Button>
        <Button asChild variant="outline" className="w-full">
          <Link to={`/backup-system/history?module=${module.name}`}>
            <Eye className="mr-2 h-4 w-4" />
            View History
          </Link>
        </Button>
      </div>
    </motion.div>
  );
};

export default ModuleBackupCard;