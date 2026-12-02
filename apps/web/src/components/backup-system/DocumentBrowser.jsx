import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { getDocuments, deleteDocument } from '@/service/serviceApi.js';
import { Loader2, Search, File, Download, Trash2, Eye, AlertTriangle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const MODULE_OPTIONS = [
  'All', 'Reforestation', 'Food Security', 'Education', 'Sports & Arts', 
  'Beneficiaries', 'Resources', 'Pickup System', 'Reports', 
  'Messages', 'Settings', 'General/Uncategorized'
];
const CATEGORY_OPTIONS = ['All', 'Report', 'Form', 'Certificate', 'Photo', 'Contract', 'Other'];

const DocumentBrowser = () => {
    const { toast } = useToast();
    const [documents, setDocuments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        module: 'All',
        category: 'All',
    });
    const [pagination, setPagination] = useState({ page: 1, hasMore: true });

    const fetchDocuments = useCallback(async (page = 1, newFilters) => {
        setIsLoading(true);
        try {
            const { data, hasMore } = await getDocuments({ ...newFilters, page, limit: 20 });
            setDocuments(prev => page === 1 ? data : [...prev, ...data]);
            setPagination({ page, hasMore });
        } catch (error) {
            toast({ variant: 'destructive', title: 'Failed to fetch documents', description: error.message });
        } finally {
            setIsLoading(false);
        }
    }, [toast]);

    useEffect(() => {
        fetchDocuments(1, filters);
    }, [filters, fetchDocuments]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };
    
    const handleDelete = async (docId, filePath) => {
        try {
            await deleteDocument(docId, filePath);
            setDocuments(prev => prev.filter(doc => doc.id !== docId));
            toast({ title: 'Document deleted successfully!' });
        } catch (error) {
            toast({ variant: 'destructive', title: 'Failed to delete document', description: error.message });
        }
    };

    const formatBytes = (bytes, decimals = 2) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    };

    return (
        <div className="space-y-6">
            <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative md:col-span-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input name="search" placeholder="Search by title, filename..." value={filters.search} onChange={handleFilterChange} className="pl-10" />
                </div>
                <select name="module" value={filters.module} onChange={handleFilterChange} className="h-10 border-gray-300 rounded-md">
                    {MODULE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <select name="category" value={filters.category} onChange={handleFilterChange} className="h-10 border-gray-300 rounded-md">
                    {CATEGORY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Title</th>
                                <th scope="col" className="px-6 py-3">Module</th>
                                <th scope="col" className="px-6 py-3">Category</th>
                                <th scope="col" className="px-6 py-3">Size</th>
                                <th scope="col" className="px-6 py-3">Upload Date</th>
                                <th scope="col" className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && pagination.page === 1 ? (
                                <tr><td colSpan="6" className="text-center p-8"><Loader2 className="w-8 h-8 animate-spin mx-auto text-primary-custom" /></td></tr>
                            ) : documents.length === 0 ? (
                                <tr><td colSpan="6" className="text-center p-8">No documents found.</td></tr>
                            ) : (
                                documents.map(doc => (
                                    <tr key={doc.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white flex items-center">
                                            <File className="w-4 h-4 mr-2 text-primary-custom" />
                                            <span className="truncate max-w-xs">{doc.title}</span>
                                        </td>
                                        <td className="px-6 py-4">{doc.module}</td>
                                        <td className="px-6 py-4">{doc.category}</td>
                                        <td className="px-6 py-4">{formatBytes(doc.file_size)}</td>
                                        <td className="px-6 py-4">{new Date(doc.upload_date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 flex items-center space-x-2">
                                            <Button asChild variant="ghost" size="icon"><a href={doc.file_url} target="_blank" rel="noopener noreferrer"><Eye className="w-4 h-4" /></a></Button>
                                            <Button asChild variant="ghost" size="icon"><a href={doc.file_url} download><Download className="w-4 h-4" /></a></Button>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This action cannot be undone. This will permanently delete the document <span className="font-bold">{doc.title}</span>.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => handleDelete(doc.id, doc.file_path)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {pagination.hasMore && (
                <div className="text-center mt-6">
                    <Button onClick={() => fetchDocuments(pagination.page + 1, filters)} disabled={isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Load More'}
                    </Button>
                </div>
            )}
        </div>
    );
};

export default DocumentBrowser;