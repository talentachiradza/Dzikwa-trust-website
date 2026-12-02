import { corsHeaders } from "./cors.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.36.0";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { application_id, new_status, admin_notes } = await req.json();

    // 1. Update Application Status
    const { data: application, error: appError } = await supabase
      .from('sponsorship_applications')
      .update({ application_status: new_status, admin_notes: admin_notes, updated_at: new Date() })
      .eq('id', application_id)
      .select('*, children(*)')
      .single();

    if (appError) throw appError;

    // 2. Side Effect: Update Child Status if Approved
    if (new_status === 'Approved' && application.child_id) {
       await supabase
         .from('children')
         .update({ 
            sponsorship_status: 'Sponsored',
            // potentially update other fields like 'sponsored_by' if that column existed, but it doesn't in current schema
         })
         .eq('id', application.child_id);
    }
    
    // 3. Send Email Notification to Sponsor
    let subject = '';
    let htmlContent = '';
    
    if (new_status === 'Approved') {
        subject = 'Sponsorship Approved! - Dzikwa Trust';
        htmlContent = `
            <h1>Congratulations, ${application.sponsor_full_name}!</h1>
            <p>Your application to sponsor <strong>${application.children?.full_name}</strong> has been approved.</p>
            <p>We are thrilled to welcome you to our family of sponsors.</p>
            <p><strong>Next Steps:</strong> You will receive payment instructions shortly.</p>
        `;
    } else if (new_status === 'Rejected') {
        subject = 'Update on your Sponsorship Application - Dzikwa Trust';
        htmlContent = `
            <p>Dear ${application.sponsor_full_name},</p>
            <p>Regarding your application to sponsor ${application.children?.full_name}.</p>
            <p>Status: ${new_status}</p>
            <p>${admin_notes ? `Note from admin: ${admin_notes}` : ''}</p>
        `;
    }

    if (subject && htmlContent) {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${RESEND_API_KEY}`
          },
          body: JSON.stringify({
            from: 'Dzikwa Trust <onboarding@resend.dev>',
            to: [application.sponsor_email],
            subject: subject,
            html: htmlContent
          })
        });
    }

    return new Response(JSON.stringify({ success: true, application }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});