import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3'
import { corsHeaders } from "./cors.ts";

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Create a Supabase client with the SERVICE ROLE KEY (required for admin auth operations)
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const email = 'ict@dzikwatrust.org'
    const password = 'ict@3147Network#77'
    let userId;

    console.log(`Attempting to configure admin user: ${email}`);

    // 1. Check if user already exists
    const { data: { users }, error: listError } = await supabaseAdmin.auth.admin.listUsers()
    
    if (listError) {
        console.error('Error listing users:', listError);
        throw listError
    }

    const existingUser = users.find(u => u.email === email)

    if (existingUser) {
      console.log('User exists, updating password...');
      // Update existing user's password
      const { data, error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
        existingUser.id,
        { 
            password: password, 
            email_confirm: true,
            user_metadata: { ...existingUser.user_metadata, full_name: 'System Admin' }
        }
      )
      if (updateError) {
          console.error('Error updating user:', updateError);
          throw updateError
      }
      userId = existingUser.id
    } else {
      console.log('User does not exist, creating...');
      // Create new user
      const { data, error: createError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: 'System Admin' }
      })
      if (createError) {
          console.error('Error creating user:', createError);
          throw createError
      }
      userId = data.user.id
    }

    console.log(`User configured. ID: ${userId}`);

    // 2. Ensure Profile exists with role='admin'
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .upsert({
        id: userId,
        role: 'admin',
        full_name: 'System Admin',
        updated_at: new Date().toISOString()
      })
    
    if (profileError) {
        console.error('Error upserting profile:', profileError);
        throw profileError
    }
    console.log('Profile upserted.');

    // 3. Add to backup_admins table if not already there
    // We check first to be safe, though insert with ignore duplicates works too depending on constraints
    const { data: existingBackupAdmin, error: backupCheckError } = await supabaseAdmin
      .from('backup_admins')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle()
      
    if (backupCheckError) {
         console.error('Error checking backup_admins:', backupCheckError);
         // We won't throw here, just log, as this is secondary
    }

    if (!existingBackupAdmin) {
      const { error: backupInsertError } = await supabaseAdmin
        .from('backup_admins')
        .insert({ user_id: userId })
      
      if (backupInsertError) {
          console.error('Error inserting backup_admin:', backupInsertError);
          throw backupInsertError
      }
      console.log('Added to backup_admins.');
    } else {
        console.log('Already a backup admin.');
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Admin user created/updated successfully',
        details: {
            email: email,
            userId: userId,
            role: 'admin'
        }
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )

  } catch (error) {
    console.error('Fatal error in edge function:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400
      }
    )
  }
})