import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, service, budget, description, honeypot } = body;

    // 1. Honeypot check for spam protection
    if (honeypot) {
      console.log('Bot detected. Submission discarded.');
      return NextResponse.json({ success: true, message: 'Inquiry processed successfully (filtered).' }, { status: 200 });
    }

    // 2. Server-side validation
    if (!name || !email || !service || !description) {
      return NextResponse.json({ success: false, error: 'Required fields (Name, Email, Service, Description) are missing.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, error: 'Invalid email address format.' }, { status: 400 });
    }

    // Fetch environment configurations
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

    // If API key is missing, trigger the mailto client fallback
    if (!web3FormsKey) {
      console.warn('WEB3FORMS_ACCESS_KEY is missing. Providing client-side mailto fallback.');
      
      const mailtoSubject = `Portfolio Inquiry: ${service} - ${name}`;
      const mailtoBody = `Hello Babar,\n\nI am contacting you regarding a project.\n\n` + 
                         `--- LEAD DETAILS ---\n` +
                         `Name: ${name}\n` +
                         `Email: ${email}\n` +
                         `Company: ${company || 'N/A'}\n` +
                         `Service Needed: ${service}\n` +
                         `Budget Range: ${budget || 'N/A'}\n\n` +
                         `Project Description:\n${description}\n`;

      // We still fall back to mailto if they haven't set up the key yet
      const toEmail = 'babar.gsa@gmail.com'; 
      const mailtoUrl = `mailto:${toEmail}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;

      return NextResponse.json({ 
        success: true, 
        fallback: true,
        mailto: mailtoUrl
      }, { status: 200 });
    }

    // 3. Dispatch email using Web3Forms (Completely Free, No Domain Required)
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject: `New Lead: ${service} - ${name}`,
        from_name: "Portfolio Website",
        name: name,
        email: email,
        message: `
          Name: ${name}
          Email: ${email}
          Company: ${company || 'N/A'}
          Service: ${service}
          Budget Range: ${budget || 'N/A'}
          
          Project Description:
          ${description}
        `
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Web3Forms API response error:', errorData);
      return NextResponse.json({ success: false, error: 'Failed to deliver message via email provider.' }, { status: 502 });
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully.' }, { status: 200 });

  } catch (error) {
    console.error('Contact API endpoint handler error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error.' }, { status: 500 });
  }
}
