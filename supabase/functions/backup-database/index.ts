import { corsHeaders } from "./cors.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

export default async function serve(req) {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { backup_type = 'full' } = await req.json().catch(() => ({}));
    const timestamp = new Date().toISOString();
    const backupId = `backup_${timestamp.replace(/[:.]/g, '-')}`;

    // Mock fetching tables (in a real scenario we'd query information_schema or use pg_dump)
    const tables = ['children', 'profiles', 'articles', 'donations', 'programs_hero'];
    const database_data = {};
    
    if (backup_type === 'full' || backup_type === 'database-only') {
      for (const table of tables) {
        const { data } = await supabaseClient.from(table).select('*').limit(100);
        database_data[table] = data || [];
      }
    }

    const files_metadata = [];
    if (backup_type === 'full' || backup_type === 'files-only') {
      const buckets = ['documents', 'downloads', 'images', 'child_images', 'child-photos', 'programs-images', 'program-downloads'];
      for (const bucket of buckets) {
        const { data } = await supabaseClient.storage.from(bucket).list();
        if (data) files_metadata.push({ bucket, files: data });
      }
    }

    const backupObject = {
      timestamp,
      backup_id: backupId,
      backup_type,
      database_data,
      files_metadata,
      status: 'completed'
    };

    const backupContent = JSON.stringify(backupObject);
    const fileName = `${backupId}.json`;
    
    const { error: uploadError } = await supabaseClient.storage
      .from('backups')
      .upload(fileName, backupContent, {
        contentType: 'application/json',
        upsert: true
      });

    if (uploadError) throw uploadError;

    const fileSizeKb = Math.round(new Blob([backupContent]).size / 1024);

    const { error: logError } = await supabaseClient.from('backup_logs').insert({
      status: 'Success',
      type: backup_type,
      file_path: fileName,
      file_size_kb: fileSizeKb,
      tables_backed_up: tables,
      records_count: { total: tables.reduce((acc, t) => acc + (database_data[t]?.length || 0), 0) },
      created_by: (await supabaseClient.auth.getUser()).data.user?.id
    });

    if (logError) console.error("Log error:", logError);

    return new Response(JSON.stringify({
      success: true,
      backup_id: backupId,
      file_path: fileName,
      file_size_kb: fileSizeKb,
      timestamp
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    });
  }
}