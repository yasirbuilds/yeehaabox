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
      // Add both hashes mentioned in the error
      "'sha256-zn8yvnTx7PynxmxG0Q0KNHGe4aKpGZvzwEhdw0J7fFk='",
      "'sha256-6mr8Ar45quF21CJYeovhvdY0vU7X9dHx9GEqZ+raHu4='",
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
      'https://region1.google-analytics.com',
    ],
    // Add frame-src and other directives directly in the config
    frameSrc: ["'self'", 'https://www.google.com'],
    imgSrc: ["'self'", 'https:', 'data:'],
    fontSrc: ["'self'", 'https:', 'data:'],
  });

  // Update CSP with additional directives
  const updatedCSP = header;// Allow fonts from any https source and data URIs

  const body = await renderToReadableStream(
    <NonceProvider>
      <RemixServer context={remixContext} url={request.url} nonce={nonce} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.__env = { nonce: "${nonce}" }`,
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
  responseHeaders.set('Content-Security-Policy', updatedCSP);
  responseHeaders.set('X-Frame-Options', 'ALLOWALL');

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}