import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qabnfmimplrdwcimrnjo.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhYm5mbWltcGxyZHdjaW1ybmpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NTQ1MjYsImV4cCI6MjA3NjUzMDUyNn0.r2MawE0CAZlx8VT6T5oXNGsNLJkMj4RQzirwFlgywZg';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};
