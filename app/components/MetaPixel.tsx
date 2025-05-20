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
  window.fbq('init', '699653979115691');
}

export function usePageView() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
  }, [location.pathname]);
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
        src="https://www.facebook.com/tr?id=699653979115691&ev=PageView&noscript=1"
      />
    </noscript>
  );
}
