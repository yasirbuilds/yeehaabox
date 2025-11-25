import {getShopAnalytics} from '@shopify/hydrogen';
import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  type ShouldRevalidateFunction,
} from '@remix-run/react';
import favicon from '~/assets/favicon.ico';
import {FOOTER_QUERY, HEADER_QUERY} from '~/lib/fragments';
import {ScrollToTop} from '~/components/ScrollRestoration';

export function Meta() {
  return (
    <>
      {/* Essential Meta Tags */}
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />

      {/* Enhanced SEO Meta Tags */}
      <title>
        Yeehaa Box - Premium Boxing Gloves & Gym Equipment | Professional
        Training Gear
      </title>
      <meta
        name="description"
        content="Discover premium boxing gloves, gym equipment, and fitness accessories at Yeehaa Box. Professional-grade training gear for fighters, athletes, and fitness enthusiasts. Free shipping on orders over $50."
      />
      <meta
        name="keywords"
        content="boxing gloves, gym equipment, fitness accessories, boxing gear, training equipment, workout gear, professional boxing, fitness training, home gym, MMA gear"
      />
      <meta name="author" content="Yeehaa Box" />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="googlebot" content="index, follow" />
      <meta
        name="google-site-verification"
        content="Ik5QQEgUxlGJyyBTaRCaXlu30yc8Ku9FWGKSAPp2Omw"
      />

      {/* Enhanced Open Graph Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Yeehaa Box" />
      <meta
        property="og:title"
        content="Yeehaa Box - Premium Boxing Gloves & Gym Equipment"
      />
      <meta
        property="og:description"
        content="Professional-grade boxing gloves, gym equipment, and fitness accessories. Built for fighters, athletes, and fitness enthusiasts. Shop high-performance training gear."
      />
      <meta property="og:url" content="https://www.yeehaabox.com" />
      <meta
        property="og:image"
        content="https://www.yeehaabox.com/Images/Logo.png"
      />
      <meta
        property="og:image:alt"
        content="Yeehaa Box Logo - Premium Boxing Equipment"
      />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Yeehaa Box - Premium Boxing Gloves & Gym Equipment"
      />
      <meta
        name="twitter:description"
        content="Professional-grade boxing gloves, gym equipment, and fitness accessories. Built for fighters, athletes, and fitness enthusiasts."
      />
      <meta
        name="twitter:image"
        content="https://www.yeehaabox.com/Images/Logo.png"
      />
      <meta
        name="twitter:image:alt"
        content="Yeehaa Box Logo - Premium Boxing Equipment"
      />

      {/* Favicon and Icons */}
      <link rel="icon" href="~/assets/favicon.ico" sizes="any" />
      <link rel="icon" href="~/assets/favicon.svg" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />

      {/* Theme and PWA */}
      <meta name="theme-color" content="#000000" />
      <meta name="application-name" content="Yeehaa Box" />
      <meta name="apple-mobile-web-app-title" content="YeehaaBox" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />

      {/* Preconnect for Performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />

      {/* Enhanced Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': 'https://www.yeehaabox.com/#organization',
                name: 'Yeehaa Box',
                alternateName: 'Yeehaa Box',
                url: 'https://www.yeehaabox.com',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.yeehaabox.com/Images/Logo.png',
                  width: 200,
                  height: 200,
                },
                sameAs: [
                  'https://www.facebook.com/yeehaabox',
                  'https://www.instagram.com/yeehaabox',
                  'https://www.twitter.com/yeehaabox',
                ],
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'customer service',
                  availableLanguage: 'English',
                  telephone: '+61 1300 932 344',
                },
                // address: {
                //   '@type': 'PostalAddress',
                //   streetAddress: '338 Pitt St',
                //   addressLocality: 'Sydney',
                //   addressRegion: 'NSW',
                //   postalCode: '2000',
                //   addressCountry: 'AU',
                // },
              },
              {
                '@type': 'WebSite',
                '@id': 'https://www.yeehaabox.com/#website',
                url: 'https://www.yeehaabox.com',
                name: 'Yeehaa Box',
                description:
                  'Premium boxing gloves, gym equipment, and fitness accessories for professional training',
                publisher: {
                  '@id': 'https://www.yeehaabox.com/#organization',
                },
                potentialAction: {
                  '@type': 'SearchAction',
                  target:
                    'https://www.yeehaabox.com/search?q={search_term_string}',
                  'query-input': 'required name=search_term_string',
                },
              },
              {
                '@type': 'Store',
                '@id': 'https://www.yeehaabox.com/#store',
                name: 'Yeehaa Box',
                description: 'Premium boxing and fitness equipment store',
                url: 'https://www.yeehaabox.com',
                logo: 'https://yeehaabox.com/Images/Logo.png',
                image: 'https://yeehaabox.com/Images/Logo.png',
                priceRange: '$$',
                currenciesAccepted: 'AUD',
                paymentAccepted: [
                  'Credit Card',
                  'PayPal',
                  'Apple Pay',
                  'Google Pay',
                  'AfterPay',
                ],
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Boxing and Fitness Equipment',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      category: 'Boxing Gloves',
                    },
                    {
                      '@type': 'Offer',
                      category: 'Gym Equipment',
                    },
                    {
                      '@type': 'Offer',
                      category: 'Fitness Accessories',
                    },
                  ],
                },
              },
              {
                '@type': 'LocalBusiness',
                '@id': 'https://www.yeehaabox.com/#localbusiness',
                name: 'Yeehaa Box',
                alternateName: 'Yeehaa Box',
                url: 'https://www.yeehaabox.com',
                telephone: '+61 1300 932 344',
                email: 'info@yeehaabox.com',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: '338 Pitt St',
                  addressLocality: 'Sydney',
                  addressRegion: 'NSW',
                  postalCode: '2000',
                  addressCountry: 'AU',
                },
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude: -33.875908,
                  longitude: 151.207916,
                },
                openingHours: 'Mo-Su 00:00-23:59',
                areaServed: {
                  '@type': 'Country',
                  name: 'Australia',
                },
                currenciesAccepted: 'AUD',
                paymentAccepted: [
                  'Credit Card',
                  'PayPal',
                  'Apple Pay',
                  'Google Pay',
                  'AfterPay',
                ],
                priceRange: '$$',
                logo: 'https://yeehaabox.com/Images/Logo.png',
                image: 'https://yeehaabox.com/Images/Logo.png',
                description:
                  'Premium boxing gloves, gym equipment, and fitness accessories. Australian owned and operated sports equipment retailer serving customers nationwide.',
                foundingDate: '2020',
                legalName: 'Yeehaa Box',
                taxID: '77 686 418 066',
                sameAs: [
                  'https://www.facebook.com/yeehaabox',
                  'https://www.instagram.com/yeehaabox',
                  'https://www.twitter.com/yeehaabox',
                  'https://g.co/kgs/WQt4QZS',
                ],
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Boxing and Fitness Equipment',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      category: 'Boxing Gloves',
                      areaServed: 'Australia',
                    },
                    {
                      '@type': 'Offer',
                      category: 'Gym Equipment',
                      areaServed: 'Australia',
                    },
                    {
                      '@type': 'Offer',
                      category: 'Fitness Accessories',
                      areaServed: 'Australia',
                    },
                  ],
                },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': 'https://www.yeehaabox.com/#breadcrumb',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.yeehaabox.com',
                  },
                ],
              },
            ],
          }),
        }}
      />
    </>
  );
}

export type RootLoader = typeof loader;

/**
 * This is important to avoid re-fetching root queries on sub-navigations
 */
export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  currentUrl,
  nextUrl,
}) => {
  // revalidate when a mutation is performed e.g add to cart, login...
  if (formMethod && formMethod !== 'GET') return true;

  // revalidate when manually revalidating via useRevalidator
  if (currentUrl.toString() === nextUrl.toString()) return true;

  // Defaulting to no revalidation for root loader data to improve performance.
  // When using this feature, you risk your UI getting out of sync with your server.
  // Use with caution. If you are uncomfortable with this optimization, update the
  // line below to `return defaultShouldRevalidate` instead.
  // For more details see: https://remix.run/docs/en/main/route/should-revalidate
  return false;
};

/**
 * The main and reset stylesheets are added in the Layout component
 * to prevent a bug in development HMR updates.
 *
 * This avoids the "failed to execute 'insertBefore' on 'Node'" error
 * that occurs after editing and navigating to another page.
 *
 * It's a temporary fix until the issue is resolved.
 * https://github.com/remix-run/remix/issues/9242
 */
export function links() {
  return [
    {
      rel: 'preconnect',
      href: 'https://cdn.shopify.com',
    },
    {
      rel: 'preconnect',
      href: 'https://shop.app',
    },
    {rel: 'icon', type: 'image/svg+xml', href: favicon},
    {
      rel: 'dns-prefetch',
      href: 'https://www.google-analytics.com',
    },
    {
      rel: 'dns-prefetch',
      href: 'https://www.googletagmanager.com',
    },
    {
      rel: 'dns-prefetch',
      href: 'https://config.gorgias.chat', // For your Gorgias chat widget
    },
    {
      rel: 'dns-prefetch',
      href: 'https://widget.gorgias.chat',
    },
    {
      rel: 'dns-prefetch',
      href: 'https://connect.facebook.net', // If using Facebook Pixel
    },
  ];
}

export async function loader(args: LoaderFunctionArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);
  const {storefront, env} = args.context;

  // Ensure proper analytics initialization with all required fields
  return {
    ...deferredData,
    ...criticalData,
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    shop: getShopAnalytics({
      storefront,
      publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
    }),
    consent: {
      checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN,
      storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      withPrivacyBanner: true,
      country: args.context.storefront.i18n.country,
      language: args.context.storefront.i18n.language,
    },
    storefrontId: env.PUBLIC_STOREFRONT_ID, // Add storefront ID for analytics
  };
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context}: LoaderFunctionArgs) {
  const {storefront} = context;

  const [header] = await Promise.all([
    storefront.query(HEADER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        headerMenuHandle: 'main-menu', // Adjust to your header menu handle
      },
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  return {header};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: LoaderFunctionArgs) {
  const {storefront, customerAccount, cart} = context;

  // defer the footer query (below the fold)
  const footer = storefront
    .query(FOOTER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        footerMenuHandle: 'footer', // Adjust to your footer menu handle
      },
    })
    .catch((error) => {
      // Log query errors, but don't throw them so the page can still render
      console.error(error);
      return null;
    });
  return {
    cart: cart.get(),
    isLoggedIn: customerAccount.isLoggedIn(),
    footer,
  };
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let errorMessage = 'Unknown error';
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorMessage = error?.data?.message ?? error.data;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="route-error">
      <h1>Oops</h1>
      <h2>{errorStatus}</h2>
      {errorMessage && (
        <fieldset>
          <pre>{errorMessage}</pre>
        </fieldset>
      )}
    </div>
  );
}
