import type {ActionFunctionArgs} from '@remix-run/node';

interface ContactFormData {
  name: string;
  phone?: string;
  email: string;
  subject?: string;
  message: string;
  agreedToTerms: boolean;
}

export async function action({request, context}: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', {status: 405});
  }

  // Get API key from context
  const apiKey = context.env.KLAVIYO_PRIVATE_KEY;

  if (!apiKey) {
    console.error('Missing KLAVIYO_PRIVATE_KEY environment variable');
    return new Response('Server configuration error', {status: 500});
  }

  const data = await request.json() as ContactFormData;
  const { name, phone, email, subject, message, agreedToTerms } = data;

  // Validate required fields
  if (!name || !email || !message) {
    return new Response('Name, email, and message are required', {status: 400});
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return new Response('Invalid email format', {status: 400});
  }

  if (!agreedToTerms) {
    return new Response('You must agree to the terms', {status: 400});
  }

  try {
    // Create an event in Klaviyo instead of a profile
    // This way we track the contact form submission without creating a marketing profile
    const eventResponse = await fetch(
      'https://a.klaviyo.com/api/events/',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'revision': '2023-12-15',
          'Authorization': `Klaviyo-API-Key ${apiKey}`,
        },
        body: JSON.stringify({
          data: {
            type: 'event',
            attributes: {
              properties: {
                // Event properties - all the form data
                'Contact Name': name.trim(),
                'Contact Email': email.trim(),
                'Contact Phone': phone ? phone.trim() : null,
                'Contact Subject': subject ? subject.trim() : null,
                'Contact Message': message.trim(),
                'Agreed to Terms': agreedToTerms,
                'Form Type': 'Contact Form',
                'Submission Date': new Date().toISOString(),
                'Source': 'Website Contact Form'
              },
              metric: {
                data: {
                  type: 'metric',
                  attributes: {
                    name: 'Contact Form from Contact Page'
                  }
                }
              },
              profile: {
                data: {
                  type: 'profile',
                  attributes: {
                    email: email.trim(),
                    // We can include basic info without creating a marketing profile
                    first_name: name.trim().split(' ')[0] || null,
                    last_name: name.trim().split(' ').slice(1).join(' ') || null,
                    phone_number: phone ? phone.trim() : null,
                    properties: {
                      'Contact Form User': true,
                      'Last Contact Date': new Date().toISOString()
                    }
                  }
                }
              }
            }
          }
        }),
      }
    );

    if (!eventResponse.ok) {
      const errorData = await eventResponse.json() as { errors?: Array<{ detail?: string }> };
      console.error('Event creation error:', errorData);
      throw new Error(errorData.errors?.[0]?.detail || 'Failed to submit contact form');
    }

    // Return success response
    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Thank you for your message! We\'ll get back to you soon.' 
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Contact form submission error:', error);
    return new Response(JSON.stringify({
      success: false,
      message: (error as Error).message || 'An unexpected error occurred. Please try again.'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}
