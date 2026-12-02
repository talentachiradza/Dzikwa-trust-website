import { createTransport } from "https://esm.sh/nodemailer@6.9.7";
import { corsHeaders } from "./cors.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const formData = await req.json();
    const fromEmail = Deno.env.get("NODEMAILER_EMAIL");
    const appPassword = Deno.env.get("NODEMAILER_APP_PASSWORD");
    const toEmail = "talentachiradza@gmail.com";

    if (!fromEmail || !appPassword) {
      throw new Error("Email credentials are not configured in environment variables.");
    }

    const transporter = createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: fromEmail,
        pass: appPassword,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const mailOptions = {
      from: `"Dzikwa Trust Website" <${fromEmail}>`,
      to: toEmail,
      replyTo: formData.email,
      subject: `New Contact Form Submission: ${formData.subject || 'No Subject'}`,
      html: `
        <p>You have a new contact form submission:</p>
        <ul>
          <li><strong>Name:</strong> ${formData.name}</li>
          <li><strong>Email:</strong> ${formData.email}</li>
          <li><strong>Phone:</strong> ${formData.phone || 'Not provided'}</li>
          <li><strong>Inquiry Type:</strong> ${formData.inquiry_type}</li>
          <li><strong>Subject:</strong> ${formData.subject || 'Not provided'}</li>
        </ul>
        <p><strong>Message:</strong></p>
        <p>${formData.message}</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ message: "Email sent successfully", info: info.response }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Error sending email:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});