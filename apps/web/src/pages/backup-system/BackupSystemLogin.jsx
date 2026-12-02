import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Shield, LogIn, Loader2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useBackupAuth } from '@/hooks/useBackupAuth';

const BackupSystemLogin = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { signIn } = useBackupAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const from = location.state?.from?.pathname || '/backup-system/dashboard';

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        const { error } = await signIn(email, password);

        if (error) {
            setError(error);
        } else {
            navigate(from, { replace: true });
        }
        setLoading(false);
    };

    return (
        <>
            <Helmet>
                <title>Backup System Login - Dzikwa Trust</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>
            <div className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="w-full max-w-md mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
                >
                    <div className="p-8">
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className="p-4 bg-primary-custom/10 rounded-full mb-4">
                                <Shield className="w-10 h-10 text-primary-custom" />
                            </div>
                            <h1 className="text-3xl font-bold text-dark-custom dark:text-light-custom">Backup System</h1>
                            <p className="text-gray-500 dark:text-gray-400 mt-2">Authorized Access Only</p>
                        </div>
                        
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-gray-600 dark:text-gray-300">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="admin@dzikwatrust.org"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:ring-primary-custom"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-gray-600 dark:text-gray-300">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:ring-primary-custom"
                                />
                            </div>

                            {error && (
                                <div className="flex items-center text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400 p-3 rounded-lg">
                                    <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0" />
                                    <p className="text-sm">{error}</p>
                                </div>
                            )}

                            <Button type="submit" className="w-full bg-primary-custom hover:bg-primary-hover text-white py-3 text-lg font-semibold rounded-lg" disabled={loading}>
                                {loading ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : (
                                    <>
                                        <LogIn className="w-5 h-5 mr-2" />
                                        Secure Sign In
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </>
    );
};

export default BackupSystemLogin;