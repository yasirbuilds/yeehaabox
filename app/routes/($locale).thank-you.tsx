import {
  type LoaderFunctionArgs,
  type MetaFunction,
} from '@shopify/remix-oxygen';
import {Link, useSearchParams} from '@remix-run/react';
import {useEffect} from 'react';

// TypeScript declarations for gtag
declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js',
      targetId: string | Date,
      config?: Record<string, any>,
    ) => void;
  }
}

export const meta: MetaFunction = () => {
  return [
    {title: 'Thank You - Yeehaa Box'},
    {name: 'robots', content: 'noindex'},
  ];
};

export async function loader({request}: LoaderFunctionArgs) {
  // This route can be used as a fallback thank you page
  return {};
}

export default function ThankYou() {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Track basic conversion if we don't have specific order details
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: 'AW-17420998179/Q2rGCMelj_4aEKOs_fJA',
        value: 1.0,
        currency: 'AUD',
      });
    }
  }, []);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-[#F5A759] rounded-lg shadow-lg p-8 text-center">
        <div className="mb-6">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h1>
          <p className="text-gray-600">
            Your order has been successfully placed.
          </p>
        </div>

        <div className="">
          <Link
            to="/collections"
            className="block w-full bg-[#F5A759] py-3 px-4 rounded-lg font-semibold border-[#F5A759] hover:bg-white border"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
