/**
 * Helper utilities for Shopify Analytics
 * This file contains functions to help with tracking analytics events.
 */

// Function to track page views
export function trackPageView(type?: string, data?: Record<string, any>) {
  // Analytics are handled by Hydrogen's Analytics component
  // This is just a helper for custom tracking needs
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'page_view', {
      page_type: type || 'page',
      ...data
    });
  }
}

// Function to track product views
export function trackProductView(product: any) {
  if (typeof window !== 'undefined' && window.gtag && product) {
    window.gtag('event', 'view_item', {
      currency: product.priceRange?.minVariantPrice?.currencyCode || 'USD',
      value: parseFloat(product.priceRange?.minVariantPrice?.amount || '0'),
      items: [
        {
          item_id: product.id,
          item_name: product.title,
          price: parseFloat(product.priceRange?.minVariantPrice?.amount || '0'),
        }
      ]
    });
  }
}

// Function to track collection views
export function trackCollectionView(collection: any) {
  if (typeof window !== 'undefined' && window.gtag && collection) {
    window.gtag('event', 'view_item_list', {
      item_list_id: collection.id,
      item_list_name: collection.title,
      items: collection.products?.map((product: any, index: number) => ({
        item_id: product.id,
        item_name: product.title,
        index: index + 1,
      })) || []
    });
  }
}

// Function to track add to cart
export function trackAddToCart(product: any, quantity: number = 1) {
  if (typeof window !== 'undefined' && window.gtag && product) {
    window.gtag('event', 'add_to_cart', {
      currency: product.priceRange?.minVariantPrice?.currencyCode || 'USD',
      value: parseFloat(product.priceRange?.minVariantPrice?.amount || '0') * quantity,
      items: [
        {
          item_id: product.id,
          item_name: product.title,
          price: parseFloat(product.priceRange?.minVariantPrice?.amount || '0'),
          quantity: quantity
        }
      ]
    });
  }
}

// Function to track checkout events
export function trackBeginCheckout(cart: any) {
  if (typeof window !== 'undefined' && window.gtag && cart) {
    const items = cart.lines?.nodes?.map((line: any, index: number) => ({
      item_id: line.merchandise?.id,
      item_name: line.merchandise?.product?.title,
      price: parseFloat(line.cost?.amountPerQuantity?.amount || '0'),
      quantity: line.quantity,
      index: index + 1,
    })) || [];

    window.gtag('event', 'begin_checkout', {
      currency: cart.cost?.totalAmount?.currencyCode || 'USD',
      value: parseFloat(cart.cost?.totalAmount?.amount || '0'),
      items: items
    });
  }
}
