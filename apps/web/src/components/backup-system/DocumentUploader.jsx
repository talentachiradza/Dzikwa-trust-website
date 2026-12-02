import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, File, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { useToast } from '@/components/ui/use-toast';
import { uploadDocument } from '@/service/serviceApi.js';
import { useBackupAuth } from '@/hooks/useBackupAuth';

const MODULE_OPTIONS = [
  'Reforestation', 'Food Security', 'Education', 'Sports & Arts', 
  'Beneficiaries', 'Resources', 'Pickup System', 'Reports', 
  'Messages', 'Settings', 'General/Uncategorized'
];

const CATEGORY_OPTIONS = ['Report', 'Form', 'Certificate', 'Photo', 'Contract', 'Other'];
const VISIBILITY_OPTIONS = ['Public', 'Internal', 'Confidential'];

const DocumentUploader = () => {
    const { toast } = useToast();
    const { user } = useBackupAuth();
    const [files, setFiles] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [metadata, setMetadata] = useState({
        title: '',
        module: MODULE_OPTIONS[0],
        category: CATEGORY_OPTIONS[0],
        description: '',
        tags: '',
        visibility: VISIBILITY_OPTIONS[1],
    });

    const onDrop = useCallback(acceptedFiles => {
        const newFiles = acceptedFiles.map(file => Object.assign(file, {
            preview: URL.createObjectURL(file)
        }));
        setFiles(prev => [...prev, ...newFiles].slice(0, 20)); // Limit to 20 files
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'application/msword': ['.doc'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
            'application/vnd.ms-excel': ['.xls'],
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'image/jpeg': ['.jpg', '.jpeg'],
            'image/png': ['.png'],
            'application/zip': ['.zip'],
            'text/csv': ['.csv'],
        },
        maxSize: 50 * 1024 * 1024, // 50MB
    });

    const removeFile = (file) => {
        setFiles(prev => prev.filter(f => f !== file));
        URL.revokeObjectURL(file.preview);
    };

    const handleMetadataChange = (e) => {
        const { name, value } = e.target;
        setMetadata(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        if (files.length === 0) {
            toast({ variant: 'destructive', title: 'No files selected!' });
            return;
        }
        if (!metadata.title) {
            toast({ variant: 'destructive', title: 'Document title is required!' });
            return;
        }

        setIsSubmitting(true);
        try {
            for (const file of files) {
                const documentData = {
                    ...metadata,
                    tags: metadata.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
                    uploaded_by: user.id
                };
                await uploadDocument(documentData, file);
            }
            toast({ title: 'Success!', description: `${files.length} document(s) uploaded successfully.` });
            setFiles([]);
            setMetadata({
                title: '', module: MODULE_OPTIONS[0], category: CATEGORY_OPTIONS[0],
                description: '', tags: '', visibility: VISIBILITY_OPTIONS[1],
            });
        } catch (error) {
            toast({ variant: 'destructive', title: 'Upload Failed', description: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    const filePreviews = files.map(file => (
        <motion.div
            key={file.path}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative p-2 border rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center space-x-2"
        >
            <File className="h-6 w-6 text-primary-custom" />
            <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{file.name}</span>
            <button onClick={() => removeFile(file)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5">
                <X className="h-3 w-3" />
            </button>
        </motion.div>
    ));

    return (
        <div className="space-y-8">
            <div
                {...getRootProps()}
                className={`p-10 border-2 border-dashed rounded-xl text-center cursor-pointer transition-colors
                ${isDragActive ? 'border-primary-custom bg-primary-custom/10' : 'border-gray-300 dark:border-gray-600 hover:border-primary-custom'}`}
            >
                <input {...getInputProps()} />
                <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    {isDragActive ? 'Drop the files here...' : 'Drag & drop files here, or click to select'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Max 20 files, 50MB each. PDF, DOCS, XLS, Images, ZIP, CSV.</p>
            </div>

            {files.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filePreviews}
                    </div>
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md space-y-4">
                        <h3 className="text-lg font-semibold">Document Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="title">Document Title</Label>
                                <Input id="title" name="title" value={metadata.title} onChange={handleMetadataChange} required />
                            </div>
                            <div>
                                <Label htmlFor="module">Module</Label>
                                <select id="module" name="module" value={metadata.module} onChange={handleMetadataChange} className="w-full h-10 border-gray-300 rounded-md">
                                    {MODULE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                            </div>
                            <div>
                                <Label htmlFor="category">Category</Label>
                                 <select id="category" name="category" value={metadata.category} onChange={handleMetadataChange} className="w-full h-10 border-gray-300 rounded-md">
                                    {CATEGORY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                            </div>
                             <div>
                                <Label htmlFor="visibility">Visibility</Label>
                                 <select id="visibility" name="visibility" value={metadata.visibility} onChange={handleMetadataChange} className="w-full h-10 border-gray-300 rounded-md">
                                    {VISIBILITY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                            </div>
                             <div className="md:col-span-2">
                                <Label htmlFor="description">Description</Label>
                                <textarea id="description" name="description" value={metadata.description} onChange={handleMetadataChange} className="w-full p-2 border-gray-300 rounded-md" rows="3"></textarea>
                            </div>
                            <div className="md:col-span-2">
                                <Label htmlFor="tags">Tags (comma-separated)</Label>
                                <Input id="tags" name="tags" value={metadata.tags} onChange={handleMetadataChange} />
                            </div>
                        </div>
                    </div>
                     <Button onClick={handleSubmit} disabled={isSubmitting} className="w-full" size="lg">
                        {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <UploadCloud className="mr-2 h-5 w-5" />}
                        {isSubmitting ? `Uploading ${files.length} file(s)...` : `Upload ${files.length} file(s)`}
                    </Button>
                </motion.div>
            )}
        </div>
    );
};

export default DocumentUploader;