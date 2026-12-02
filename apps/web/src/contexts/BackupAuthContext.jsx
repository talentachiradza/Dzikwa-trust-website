import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

export const BackupAuthContext = createContext(undefined);

export const BackupAuthProvider = ({ children }) => {
    const { toast } = useToast();
    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkBackupAdmin = useCallback(async (userId) => {
        if (!userId) return false;
        try {
            const { data, error } = await supabase
                .from('backup_admins')
                .select('user_id')
                .eq('user_id', userId);
            
            if (error) {
                console.error("Error checking backup admin status:", error);
                return false;
            }
            return data && data.length > 0;
        } catch (err) {
            console.error("Unexpected error checking backup admin:", err);
            return false;
        }
    }, []);

    const handleSession = useCallback(async (currentSession) => {
        if (currentSession?.user) {
            const isAdmin = await checkBackupAdmin(currentSession.user.id);
            if (isAdmin) {
                setSession(currentSession);
                setUser(currentSession.user);
            } else {
                setSession(null);
                setUser(null);
            }
        } else {
            setSession(null);
            setUser(null);
        }
        setLoading(false);
    }, [checkBackupAdmin]);

    useEffect(() => {
        let mounted = true;
        const init = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (mounted) await handleSession(session);
        };
        init();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
             if (mounted) {
                 if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'INITIAL_SESSION') {
                     await handleSession(session);
                 } else if (event === 'SIGNED_OUT') {
                     setSession(null);
                     setUser(null);
                     setLoading(false);
                 }
             }
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, [handleSession]);

    const signIn = useCallback(async (email, password) => {
        // First, normal sign in
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        
        if (error) {
            return { error: error.message };
        }

        if (data.user) {
            const isAdmin = await checkBackupAdmin(data.user.id);
            if (!isAdmin) {
                await supabase.auth.signOut();
                return { error: "Access Denied: You do not have backup administrator privileges." };
            }
        }
        return { error: null };
    }, [checkBackupAdmin]);

    const signOut = useCallback(async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            toast({
                variant: "destructive",
                title: "Error signing out",
                description: error.message
            });
        }
        setUser(null);
        setSession(null);
    }, [toast]);

    const value = useMemo(() => ({
        user,
        session,
        loading,
        signIn,
        signOut
    }), [user, session, loading, signIn, signOut]);

    return <BackupAuthContext.Provider value={value}>{children}</BackupAuthContext.Provider>;
};