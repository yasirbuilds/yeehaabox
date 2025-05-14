import type {ActionFunctionArgs} from '@remix-run/node';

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

  const data = await request.json();
  const email = data.email;

  if (!email) {
    return new Response('Email is required', {status: 400});
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return new Response('Invalid email format', {status: 400});
  }

  try {
    // Step 1: Create/identify profile in Klaviyo
    const profileResponse = await fetch(
      'https://a.klaviyo.com/api/profiles/',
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
            type: 'profile',
            attributes: {
              email: email.trim(),
              // You can add more attributes like first_name, last_name, etc.
              properties: {
                'Source': 'Coming Soon Page',
                'Signup Date': new Date().toISOString()
              }
            }
          }
        }),
      }
    );

    if (!profileResponse.ok) {
      const errorData = await profileResponse.json();
      console.error('Profile creation error:', errorData);
      throw new Error(errorData.errors?.[0]?.detail || 'Failed to create profile');
    }

    const profileData = await profileResponse.json();
    const profileId = profileData.data.id;

    // Step 2: Add the profile to a list (if you have a list ID)
    // You can get the list ID from your Klaviyo account or env variable
    const listId = context.env.KLAVIYO_LIST_ID;
    
    if (listId) {
      const subscriptionResponse = await fetch(
        `https://a.klaviyo.com/api/lists/${listId}/relationships/profiles/`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'revision': '2023-12-15',
            'Authorization': `Klaviyo-API-Key ${apiKey}`,
          },
          body: JSON.stringify({
            data: [
              {
                type: 'profile',
                id: profileId
              }
            ]
          }),
        }
      );

      if (!subscriptionResponse.ok) {
        const errorData = await subscriptionResponse.json();
        console.error('List subscription error:', errorData);
        // Don't throw here, as the profile was still created successfully
        // Just log the error and continue
      }
    }

    // Return success response
    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Thank you for subscribing!' 
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Subscription process error:', error);
    return new Response(JSON.stringify({
      success: false,
      message: error.message || 'An unexpected error occurred'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}