import { useEffect } from 'react';
import { useLocation } from '@remix-run/react';

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

function initializeFbq() {
  window.fbq = function() {
    window.fbq.callMethod ? 
      window.fbq.callMethod.apply(window.fbq, arguments) : 
      window.fbq.queue.push(arguments)
  };
  window._fbq = window.fbq;
  window.fbq.push = window.fbq;
  window.fbq.loaded = true;
  window.fbq.version = '2.0';
  window.fbq.queue = [];
  window.fbq('init', '1169641304598200');
}

export function usePageView() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location.pathname]);
}

// Meta Pixel tracking functions
export function trackMetaProductView(product: any, selectedVariant?: any) {
  if (typeof window !== 'undefined' && window.fbq) {
    const variant = selectedVariant || product.variants?.nodes?.[0];
    window.fbq('track', 'ViewContent', {
      content_name: product.title,
      content_ids: [variant?.id || product.id],
      content_type: 'product',
      value: parseFloat(variant?.price?.amount || product.priceRange?.minVariantPrice?.amount || '0'),
      currency: variant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || 'AUD',
    });
  }
}

export function trackMetaAddToCart(product: any, variant: any, quantity: number = 1) {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'AddToCart', {
      content_name: product.title,
      content_ids: [variant?.id || product.id],
      content_type: 'product',
      value: parseFloat(variant?.price?.amount || '0') * quantity,
      currency: variant?.price?.currencyCode || 'AUD',
    });
  }
}

export function trackMetaInitiateCheckout(cart: any) {
  if (typeof window !== 'undefined' && window.fbq && cart) {
    const contentIds = cart.lines?.nodes?.map((line: any) => line.merchandise?.id) || [];
    window.fbq('track', 'InitiateCheckout', {
      content_ids: contentIds,
      contents: cart.lines?.nodes?.map((line: any) => ({
        id: line.merchandise?.id,
        quantity: line.quantity,
      })) || [],
      value: parseFloat(cart.cost?.totalAmount?.amount || '0'),
      currency: cart.cost?.totalAmount?.currencyCode || 'AUD',
      num_items: cart.totalQuantity || 0,
    });
  }
}

export function trackMetaPurchase(orderData: any) {
  if (typeof window !== 'undefined' && window.fbq && orderData) {
    const contentIds = orderData.lineItems?.map((line: any) => 
      line.variant?.id || line.merchandise?.id
    ) || [];
    
    window.fbq('track', 'Purchase', {
      content_ids: contentIds,
      contents: orderData.lineItems?.map((line: any) => ({
        id: line.variant?.id || line.merchandise?.id,
        quantity: line.quantity,
      })) || [],
      value: parseFloat(orderData.totalPrice?.amount || orderData.cost?.totalAmount?.amount || '0'),
      currency: orderData.totalPrice?.currencyCode || orderData.cost?.totalAmount?.currencyCode || 'AUD',
      transaction_id: orderData.orderNumber || orderData.id,
    });
  }
}

export function MetaPixel() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Only initialize once
    if (!window.fbq) {
      initializeFbq();
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
    }
  }, []); // Empty dependency array means this only runs once

  // Track page views
  usePageView();

  // Keep noscript fallback
  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{display: 'none'}}
        src="https://www.facebook.com/tr?id=1169641304598200&ev=PageView&noscript=1"
      />
    </noscript>
  );
}
