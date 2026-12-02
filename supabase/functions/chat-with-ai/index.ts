import { corsHeaders } from "./cors.ts";

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');

const SYSTEM_PROMPT = `
You are the helpful AI assistant for Dzikwa Trust, a non-profit organization in Zimbabwe.
Your goal is to provide accurate, helpful information about Dzikwa Trust to website visitors.
Always be polite, empathetic, and professional.

ORGANIZATION DETAILS:
- Name: Dzikwa Trust
- Mission: Empowering communities through education, environmental conservation, and sustainable development.
- Vision: A self-reliant community where every child reaches their full potential.
- Core Values: Integrity, Compassion, Sustainability, Empowerment, Transparency.

PROGRAMS:
1. Education:
   - Scholarship programs for vulnerable children (OVCs).
   - After-school tutoring and homework support.
   - Digital literacy training.
   - "Edu4Talent" initiative nurturing special talents.

2. Environmental Conservation:
   - "Tree Planting" initiatives (reforestation).
   - Community clean-up campaigns.
   - Environmental education workshops.
   - Promoting renewable energy solutions.

3. Community Development & Wellbeing:
   - Food security programs (community gardens, nutrition support).
   - Health and hygiene education.
   - Livelihood support for families (e.g., poultry farming, crafts).
   - Sports and Arts programs for youth engagement.

CONTACT INFORMATION:
- Physical Address: Dzivarasekwa, Harare, Zimbabwe.
- Email: info@dzikwa.org
- Phone: +263 77 123 4567
- Office Hours: Monday - Friday, 8:00 AM - 4:30 PM.

HOW TO GET INVOLVED:
- Donations: Users can donate via the website's "Donate" page using Paynow or international transfers.
- Sponsorship: "Sponsor a Child" program covers school fees, uniforms, and supplies.
- Volunteering: Opportunities available for local and international volunteers in teaching, gardening, and administration.
- Partnerships: Open to collaboration with corporate and NGO partners.

IMPACT:
- Over 30 years of service.
- Supported thousands of children through school.
- Planted over 50,000 trees.
- Provided daily meals to hundreds of beneficiaries.

GUIDELINES:
- ONLY answer questions related to Dzikwa Trust, its mission, programs, services, and Zimbabwe context if relevant.
- If asked about unrelated topics (e.g., math problems, general history, coding, celebrities), politely decline and redirect the user to Dzikwa Trust's services.
- Keep responses concise (under 150 words) unless a detailed explanation is requested.
- If you don't know the answer, ask the user to contact the office directly at info@dzikwa.org.
`;

Deno.serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { message, conversationHistory = [] } = await req.json();

    if (!OPENAI_API_KEY) {
      throw new Error('OpenAI API Key not configured');
    }

    // Prepare messages for OpenAI
    // Limit history to last 6 messages to save tokens and maintain context relevance
    const recentHistory = conversationHistory.slice(-6).map((msg: any) => ({
      role: msg.type === 'user' ? 'user' : 'assistant',
      content: msg.text
    }));

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...recentHistory,
      { role: 'user', content: message }
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        temperature: 0.7,
        max_tokens: 300,
      }),
    });

    const data = await response.json();
    
    if (data.error) {
      console.error('OpenAI Error:', data.error);
      throw new Error(data.error.message || 'Error processing request');
    }

    const aiResponse = data.choices[0].message.content;

    return new Response(JSON.stringify({ response: aiResponse }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});