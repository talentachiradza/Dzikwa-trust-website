import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Construction } from 'lucide-react';

const BackupSettingsPage = () => {
    const { toast } = useToast();

    const handleRequestFeature = () => {
        toast({
            title: "🚧 Feature Under Construction!",
            description: "This feature isn't implemented yet—but you can request it in your next prompt! 🚀",
            duration: 5000,
        });
    };

    return (
        <>
            <Helmet>
                <title>Settings - Backup System</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="p-4 sm:p-6 lg:p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-7xl mx-auto"
                >
                    <header className="mb-8">
                        <h1 className="text-3xl font-bold text-dark-custom dark:text-light-custom">System Settings</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage backup system configurations and preferences.</p>
                    </header>

                    <div className="flex flex-col items-center justify-center text-center bg-white dark:bg-gray-800 p-12 rounded-2xl shadow-lg border-2 border-dashed">
                        <Construction className="w-16 h-16 text-yellow-500 mb-6" />
                        <h2 className="text-2xl font-bold text-dark-custom dark:text-light-custom mb-2">Coming Soon!</h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-md mb-6">
                            The ability to manage system settings, storage providers, and notification preferences is under development.
                        </p>
                        <Button onClick={handleRequestFeature}>
                            Request This Feature
                        </Button>
                    </div>
                </motion.div>
            </div>
        </>
    );
};

export default BackupSettingsPage;