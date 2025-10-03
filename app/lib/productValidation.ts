/**
 * Product data validation utilities
 * Ensures product information is complete and not generic
 */

export interface ProductValidation {
  isValid: boolean;
  issues: string[];
  warnings: string[];
}

/**
 * Validate product data for completeness and quality
 */
export function validateProductData(product: any): ProductValidation {
  const issues: string[] = [];
  const warnings: string[] = [];

  // Check for missing essential data
  if (!product?.title || product.title.trim() === '') {
    issues.push('Product title is missing');
  }

  if (!product?.description && !product?.descriptionHtml) {
    issues.push('Product description is missing');
  }

  if (!product?.media?.nodes?.length) {
    issues.push('Product images are missing');
  }

  // Check for generic or placeholder content
  if (product?.description?.toLowerCase().includes('lorem ipsum')) {
    issues.push('Product description contains placeholder text (Lorem Ipsum)');
  }

  if (product?.title?.toLowerCase().includes('placeholder')) {
    issues.push('Product title contains placeholder text');
  }

  if (product?.title?.toLowerCase().includes('test') || product?.title?.toLowerCase().includes('sample')) {
    warnings.push('Product title may contain test/sample text');
  }

  // Check for missing pricing
  if (!product?.priceRange?.minVariantPrice?.amount) {
    issues.push('Product pricing information is missing');
  }

  // Check for missing product categories/collections
  if (!product?.collections?.nodes?.length) {
    warnings.push('Product is not assigned to any collections');
  }

  // Check for missing SEO data
  if (!product?.seo?.title && !product?.title) {
    warnings.push('SEO title is missing');
  }

  if (!product?.seo?.description && !product?.description) {
    warnings.push('SEO description is missing');
  }

  // Check image alt text
  if (product?.media?.nodes?.some((media: any) => 
    !media?.image?.altText || media.image.altText.trim() === ''
  )) {
    warnings.push('Some product images are missing alt text');
  }

  // Check for product variants
  if (!product?.variants?.nodes?.length && !product?.selectedOrFirstAvailableVariant) {
    issues.push('Product has no available variants');
  }

  return {
    isValid: issues.length === 0,
    issues,
    warnings,
  };
}

/**
 * Validate collection data
 */
export function validateCollectionData(collection: any): ProductValidation {
  const issues: string[] = [];
  const warnings: string[] = [];

  if (!collection?.title || collection.title.trim() === '') {
    issues.push('Collection title is missing');
  }

  if (!collection?.description) {
    warnings.push('Collection description is missing');
  }

  if (collection?.description?.toLowerCase().includes('lorem ipsum')) {
    issues.push('Collection description contains placeholder text');
  }

  if (!collection?.products?.nodes?.length) {
    warnings.push('Collection has no products');
  }

  return {
    isValid: issues.length === 0,
    issues,
    warnings,
  };
}

/**
 * Generate product schema with validation
 */
export function generateValidatedProductSchema(product: any, selectedVariant: any) {
  const validation = validateProductData(product);
  
  if (!validation.isValid) {
    console.warn('Product validation failed:', validation.issues);
  }

  // Use validated or fallback data
  const title = product?.title || 'Yeehaa Box Product';
  const description = product?.description || 'Premium boxing and fitness equipment from Yeehaa Box Australia';
  const image = selectedVariant?.image?.url || product?.media?.nodes?.[0]?.image?.url || 'https://www.yeehaabox.com/Images/Logo.png';
  const price = selectedVariant?.price?.amount || '0';
  const currency = selectedVariant?.price?.currencyCode || 'AUD';

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description: description,
    image: image,
    url: `https://www.yeehaabox.com/products/${product?.handle}`,
    brand: {
      '@type': 'Brand',
      name: 'Yeehaa Box'
    },
    offers: {
      '@type': 'Offer',
      price: price,
      priceCurrency: currency,
      availability: selectedVariant?.availableForSale ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Yeehaa Box',
        url: 'https://www.yeehaabox.com'
      }
    }
  };
}

/**
 * Check for Australian-specific requirements
 */
export function validateAustralianCompliance(product: any): ProductValidation {
  const issues: string[] = [];
  const warnings: string[] = [];

  // Check for Australian pricing (AUD)
  const currency = product?.priceRange?.minVariantPrice?.currencyCode;
  if (currency && currency !== 'AUD') {
    warnings.push(`Product pricing not in AUD (found: ${currency})`);
  }

  // Check for Australian shipping information
  if (product?.description && !product.description.toLowerCase().includes('australia')) {
    warnings.push('Product description may not mention Australian availability/shipping');
  }

  return {
    isValid: issues.length === 0,
    issues,
    warnings,
  };
}
