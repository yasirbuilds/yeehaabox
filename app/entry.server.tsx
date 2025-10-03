import type { EntryContext, AppLoadContext } from '@shopify/remix-oxygen';
import { RemixServer } from '@remix-run/react';
import { isbot } from 'isbot';
import { renderToReadableStream } from 'react-dom/server';
import { createContentSecurityPolicy } from '@shopify/hydrogen';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: EntryContext,
  context: AppLoadContext
) {
  const { nonce, header, NonceProvider } = createContentSecurityPolicy({
    shop: {
      checkoutDomain: context.env.PUBLIC_CHECKOUT_DOMAIN,
      storeDomain: context.env.PUBLIC_STORE_DOMAIN,
    },
    scriptSrc: [
      "'self'",
      'https://cdn.shopify.com',
      'https://www.googletagmanager.com',
      'https://www.google-analytics.com',
      'https://www.google.com',
      'https://googleads.g.doubleclick.net',
      'https://*.doubleclick.net',
      'https://static.klaviyo.com', // Klaviyo script source
      'https://a.klaviyo.com', // Klaviyo API domain
      'https://connect.facebook.net',
      'https://www.facebook.com',
      'https://config.gorgias.chat', // Gorgias chat script
      'https://storage.googleapis.com', // Gorgias assets
      'https://*.gorgias.chat', // Gorgias subdomains
      "'sha256-zn8yvnTx7PynxmxG0Q0KNHGe4aKpGZvzwEhdw0J7fFk='",
      "'sha256-6mr8Ar45quF21CJYeovhvdY0vU7X9dHx9GEqZ+raHu4='",
      "'sha256-ISbyssd8gtbBztoE8bOHmNA85gLqArQLDpBHx33PciM='", // Google Analytics script hash
      "'sha256-1sEOhvzHz0MWcjT7vV3qQYNbZMgpCoZGcqi9r3ldDNU='", // Add the new hash from the error
    ],
    connectSrc: [
      "'self'",
      'https://monorail-edge.shopifysvc.com',
      'http://localhost:*',
      'ws://localhost:*',
      'ws://127.0.0.1:*',
      'ws://*.tryhydrogen.dev:*',
      'https://www.google-analytics.com',
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://*.googletagmanager.com',
      'https://www.google.com',
      'https://googleads.g.doubleclick.net',
      'https://*.doubleclick.net',
      'https://www.googleadservices.com', // Google Ads conversion tracking
      'https://googleads.g.doubleclick.net', // Google Ads
      'https://region1.google-analytics.com',
      'https://a.klaviyo.com', // Klaviyo API domain
      'https://www.facebook.com',
      'https://connect.facebook.net',
      'https://config.gorgias.chat', // Gorgias chat API
      'https://*.gorgias.chat', // Gorgias API subdomains
      'wss://*.gorgias.chat', // Gorgias WebSocket
      'https://storage.googleapis.com', // Gorgias file storage
    ],
    frameSrc: [
      "'self'", 
      'https://www.google.com',
      'https://www.googletagmanager.com',
      'https://td.doubleclick.net',
      'https://*.doubleclick.net',
      'https://www.facebook.com',
      'https://*.gorgias.chat',
      'https://www.youtube.com',
      'https://youtube.com',
      'https://*.youtube.com',
    ],
    imgSrc: [
      "'self'", 
      'https:', 
      'data:',
      'https://static.klaviyo.com', // Klaviyo images
      'https://www.facebook.com',
      'https://*.gorgias.chat', // Gorgias images
      'https://storage.googleapis.com', // Gorgias file storage
    ],
    fontSrc: ["'self'", 'https:', 'data:'],
    styleSrc: [
      "'self'",
      "'unsafe-inline'",
      'https://cdn.shopify.com',
      'http://localhost:*',
      'https://fonts.googleapis.com', // Google Fonts for Gorgias chat
    ],
  });

  // Add Klaviyo script to the body
  const klaviyoScript = `
    (function() {
      var script = document.createElement('script');
      script.src = 'https://static.klaviyo.com/onsite/js/klaviyo.js?company_id=YOUR_COMPANY_ID';
      script.async = true;
      document.head.appendChild(script);
    })();
  `;

  const body = await renderToReadableStream(
    <NonceProvider>
      <RemixServer context={remixContext} url={request.url} nonce={nonce} />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.__env = { nonce: "${nonce}" };
            window.__nonce = "${nonce}";
            ${klaviyoScript}
          `,
        }}
        nonce={nonce}
      />
    </NonceProvider>,
    {
      nonce,
      signal: request.signal,
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    }
  );

  if (isbot(request.headers.get('user-agent'))) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  responseHeaders.set('Content-Security-Policy', header);
  responseHeaders.set('X-Frame-Options', 'ALLOWALL');

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}