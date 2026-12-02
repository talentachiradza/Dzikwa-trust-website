import { corsHeaders } from "./cors.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.36.0";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

const DZIKWA_LOGO_URL = "https://www.dzikwatrust.org/wp-content/uploads/2023/12/dzikwa-logo-hhh.png";
const BRAND_COLOR = "#008080"; // Teal/Green

const emailStyles = `
  body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
  .header { text-align: center; border-bottom: 2px solid ${BRAND_COLOR}; padding-bottom: 20px; margin-bottom: 30px; }
  .logo { max-width: 150px; height: auto; }
  .content { padding: 0 10px; }
  .button { display: inline-block; padding: 12px 24px; background-color: ${BRAND_COLOR}; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
  .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #888; text-align: center; }
  .info-box { background-color: #f9f9f9; border-left: 4px solid ${BRAND_COLOR}; padding: 15px; margin: 20px 0; }
  h1 { color: ${BRAND_COLOR}; font-size: 24px; margin-bottom: 10px; }
  h2 { font-size: 18px; margin-top: 20px; margin-bottom: 10px; }
  strong { color: #000; }
`;

const getConfirmationTemplate = (data) => `
  <!DOCTYPE html>
  <html>
  <head><style>${emailStyles}</style></head>
  <body>
    <div class="header">
      <img src="${DZIKWA_LOGO_URL}" alt="Dzikwa Trust Logo" class="logo">
    </div>
    <div class="content">
      <h1>Thank you for your application, ${data.sponsorName}!</h1>
      <p>We have successfully received your request to sponsor <strong>${data.childName}</strong>.</p>
      
      <div class="info-box">
        <p><strong>Application ID:</strong> ${data.applicationId}</p>
        <p><strong>Child:</strong> ${data.childName}</p>
        <p><strong>Location:</strong> ${data.childLocation || 'Harare, Zimbabwe'}</p>
      </div>

      <h2>Next Steps</h2>
      <p>Our team is currently reviewing your application. This process typically takes 1-3 business days. Once approved, you will receive another email with payment details and further instructions.</p>
      
      <p>Your support makes a tangible difference in the lives of vulnerable children. Thank you for choosing to be part of our family.</p>
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} Dzikwa Trust. All rights reserved.</p>
      <p>Harare, Zimbabwe</p>
    </div>
  </body>
  </html>
`;

const getApprovalTemplate = (data) => `
  <!DOCTYPE html>
  <html>
  <head><style>${emailStyles}</style></head>
  <body>
    <div class="header">
      <img src="${DZIKWA_LOGO_URL}" alt="Dzikwa Trust Logo" class="logo">
    </div>
    <div class="content">
      <h1>Congratulations! Your Sponsorship is Approved</h1>
      <p>Dear ${data.sponsorName},</p>
      <p>We are thrilled to welcome you as the official sponsor of <strong>${data.childName}</strong>!</p>
      
      <div class="info-box">
        <h3>Sponsorship Details</h3>
        <p><strong>Child:</strong> ${data.childName}</p>
        <p><strong>Monthly Amount:</strong> $${data.monthlyAmount}</p>
      </div>

      <h2>Payment Instructions</h2>
      <p>To finalize your sponsorship, please proceed with your first monthly contribution:</p>
      <div style="background: #f0fdf4; padding: 15px; border-radius: 5px; border: 1px solid #bbf7d0;">
        ${data.paymentInstructions ? data.paymentInstructions.replace(/\n/g, '<br>') : 'Please contact us for payment details.'}
      </div>

      <p>Once we receive your first payment, you will gain access to your sponsor portal where you can write letters, see school reports, and receive photo updates.</p>
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} Dzikwa Trust. All rights reserved.</p>
    </div>
  </body>
  </html>
`;

const getRejectionTemplate = (data) => `
  <!DOCTYPE html>
  <html>
  <head><style>${emailStyles}</style></head>
  <body>
    <div class="header">
      <img src="${DZIKWA_LOGO_URL}" alt="Dzikwa Trust Logo" class="logo">
    </div>
    <div class="content">
      <h1>Update on Your Sponsorship Application</h1>
      <p>Dear ${data.sponsorName},</p>
      <p>Thank you for your interest in sponsoring a child with Dzikwa Trust.</p>
      
      <p>After careful review, we are unable to proceed with your specific sponsorship application for <strong>${data.childName}</strong> at this time.</p>
      
      <div class="info-box" style="border-left-color: #ef4444;">
        <p><strong>Reason:</strong> ${data.reason || 'Administrative decision'}</p>
      </div>

      <p>There are many other ways to support our mission, including one-time donations or general program support. We hope you will consider these alternatives.</p>
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} Dzikwa Trust. All rights reserved.</p>
    </div>
  </body>
  </html>
`;

const getAdminNotificationTemplate = (data) => `
  <!DOCTYPE html>
  <html>
  <head><style>${emailStyles}</style></head>
  <body>
    <div class="header">
      <img src="${DZIKWA_LOGO_URL}" alt="Dzikwa Trust Logo" class="logo">
    </div>
    <div class="content">
      <h1>New Sponsorship Application</h1>
      <p>A new sponsorship application has been submitted.</p>
      
      <div class="info-box">
        <p><strong>Sponsor:</strong> ${data.sponsorName}</p>
        <p><strong>Child:</strong> ${data.childName}</p>
        <p><strong>Amount:</strong> $${data.monthlyAmount}</p>
        <p><strong>Application ID:</strong> ${data.applicationId}</p>
      </div>

      <a href="https://dzikwatrust.org/admin/sponsorship-applications" class="button">View in Admin Panel</a>
    </div>
    <div class="footer">
      <p>System Notification - Dzikwa Trust</p>
    </div>
  </body>
  </html>
`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { 
      emailType, 
      sponsorEmail, 
      sponsorName, 
      applicationId, 
      childName, 
      childLocation, 
      monthlyAmount, 
      paymentInstructions, 
      reason,
      adminEmail = "talentachiradza@gmail.com" // Fallback
    } = await req.json();

    if (!RESEND_API_KEY) {
      throw new Error("Missing RESEND_API_KEY configuration");
    }

    let html = "";
    let subject = "";
    let toEmail = sponsorEmail;
    let fromEmail = "Dzikwa Trust <onboarding@resend.dev>"; // Change to verified domain in prod

    switch (emailType) {
      case 'confirmation':
        subject = "Sponsorship Application Received - Dzikwa Trust";
        html = getConfirmationTemplate({ sponsorName, childName, applicationId, childLocation });
        break;
      case 'approval':
        subject = "Congratulations! Sponsorship Approved - Dzikwa Trust";
        html = getApprovalTemplate({ sponsorName, childName, monthlyAmount, paymentInstructions });
        break;
      case 'rejection':
        subject = "Update on Sponsorship Application - Dzikwa Trust";
        html = getRejectionTemplate({ sponsorName, childName, reason });
        break;
      case 'admin_notification':
        subject = `New Sponsorship App: ${sponsorName}`;
        html = getAdminNotificationTemplate({ sponsorName, childName, monthlyAmount, applicationId });
        toEmail = adminEmail;
        break;
      default:
        throw new Error("Invalid email type");
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: subject,
        html: html
      })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(JSON.stringify(data));
    }

    return new Response(JSON.stringify({ success: true, id: data.id }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error("Email sending error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});