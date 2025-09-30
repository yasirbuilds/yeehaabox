/**
 * Domain configuration utility to ensure consistent domain usage across the application
 */

export const DOMAIN_CONFIG = {
  // Primary domain with www
  PRIMARY_DOMAIN: 'https://www.yeehaabox.com',
  
  // Domain without www (for backup/redirect)
  DOMAIN_WITHOUT_WWW: 'https://yeehaabox.com',
  
  // Local development
  LOCAL_DOMAIN: 'http://localhost:3000',
} as const;

/**
 * Get the appropriate domain based on environment
 */
export function getDomain(): string {
  if (typeof window !== 'undefined') {
    // Client-side
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    return isLocal ? DOMAIN_CONFIG.LOCAL_DOMAIN : DOMAIN_CONFIG.PRIMARY_DOMAIN;
  }
  
  // Server-side - use environment variable if available, otherwise default to primary domain
  return process.env.SHOPIFY_STORE_DOMAIN || DOMAIN_CONFIG.PRIMARY_DOMAIN;
}

/**
 * Generate canonical URL with consistent domain
 */
export function getCanonicalUrl(path: string = ''): string {
  const domain = getDomain();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${domain}${cleanPath}`;
}

/**
 * Generate meta tags with consistent domain
 */
export function generateMetaTags({
  title,
  description,
  path = '',
  image,
  type = 'website',
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'product' | 'article';
}) {
  const canonicalUrl = getCanonicalUrl(path);
  const defaultImage = `${getDomain()}/Images/Logo.png`;
  const ogImage = image || defaultImage;

  return [
    {title},
    {name: 'description', content: description},
    {rel: 'canonical', href: canonicalUrl},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: type},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:site_name', content: 'Yeehaa Box'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
  ];
}
