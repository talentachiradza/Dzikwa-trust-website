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
    const body = await req.json();
    const { child_id, sponsor_email, ...otherData } = body;

    // 1. Rate Limiting Check (Simple)
    // Check if this email submitted in last 1 hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count: recentSubmissions, error: rateError } = await supabase
      .from('sponsorship_applications')
      .select('*', { count: 'exact' })
      .eq('sponsor_email', sponsor_email)
      .gte('submitted_at', oneHourAgo);

    if (!rateError && recentSubmissions >= 5) {
       return new Response(JSON.stringify({ error: "Too many submissions. Please try again later." }), { 
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
       });
    }

    // 2. Insert Application
    const { data: application, error: dbError } = await supabase
      .from('sponsorship_applications')
      .insert([{ child_id, sponsor_email, ...otherData }])
      .select()
      .single();

    if (dbError) throw dbError;

    // 3. Send Confirmation Email to Sponsor
    const confirmationRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'Dzikwa Trust <onboarding@resend.dev>', // Should use a verified domain in prod
        to: [sponsor_email],
        subject: 'Sponsorship Application Received - Dzikwa Trust',
        html: `
          <h1>Thank you, ${body.sponsor_full_name}!</h1>
          <p>We have received your application to sponsor a child. This is the first step towards changing a life forever.</p>
          <p><strong>Application ID:</strong> ${application.id}</p>
          <p>We will review your application and get back to you within 2-3 business days.</p>
          <br/>
          <p>Best regards,<br/>Dzikwa Trust Team</p>
        `
      })
    });

    // 4. Send Notification to Admin (using same email for demo purposes or configured admin email)
    // In a real app, you'd fetch admin emails or use a hardcoded one.
    const adminEmail = 'talentachiradza@gmail.com'; 
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'Dzikwa Trust System <onboarding@resend.dev>',
        to: [adminEmail],
        subject: 'New Sponsorship Application',
        html: `
          <h2>New Sponsorship Application</h2>
          <p><strong>Sponsor:</strong> ${body.sponsor_full_name} (${sponsor_email})</p>
          <p><strong>Type:</strong> ${body.sponsorship_type}</p>
          <p>Please review in the admin dashboard.</p>
        `
      })
    });

    return new Response(JSON.stringify({ success: true, applicationId: application.id }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});