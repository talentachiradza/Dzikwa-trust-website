import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import DocumentUploader from '@/components/backup-system/DocumentUploader';

const UploadsPage = () => {
    return (
        <>
            <Helmet>
                <title>Document Uploader - Backup System</title>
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
                        <div>
                            <h1 className="text-3xl font-bold text-dark-custom dark:text-light-custom">Document Upload System</h1>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">
                                Securely upload and manage module-specific documents.
                            </p>
                        </div>
                    </header>
                    <DocumentUploader />
                </motion.div>
            </div>
        </>
    );
};

export default UploadsPage;