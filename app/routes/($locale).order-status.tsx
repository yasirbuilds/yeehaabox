import { type LoaderFunctionArgs, type MetaFunction } from '@shopify/remix-oxygen';
import { useLoaderData, useSearchParams } from '@remix-run/react';
import { useEffect } from 'react';
import { trackPurchase } from '~/lib/analytics';
import { trackMetaPurchase } from '~/components/MetaPixel';

export const meta: MetaFunction = () => {
  return [
    { title: 'Order Confirmation - Yeehaa Box' },
    { name: 'robots', content: 'noindex' },
  ];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const orderToken = url.searchParams.get('order_token');
  const orderId = url.searchParams.get('order_id');
  const orderNumber = url.searchParams.get('order_number');
  const total = url.searchParams.get('total');
  const currency = url.searchParams.get('currency');

  return {
    orderToken,
    orderId,
    orderNumber,
    total: total ? parseFloat(total) : null,
    currency: currency || 'AUD',
  };
}

export default function OrderStatus() {
  const { orderToken, orderId, orderNumber, total, currency } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Track the purchase conversion when the page loads
    if (orderNumber && total) {
      const orderData = {
        orderNumber,
        id: orderId,
        totalPrice: {
          amount: total.toString(),
          currencyCode: currency,
        },
        lineItems: [], // Would need to be passed in from Shopify if available
      };
      
      // Track for Google Analytics and Google Ads
      trackPurchase(orderData);
      
      // Track for Meta Pixel
      trackMetaPurchase(orderData);
    }
  }, [orderNumber, orderId, total, currency]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Thank You for Your Order!
          </h1>
          <p className="text-gray-600">
            Your order has been confirmed and will be processed shortly.
          </p>
        </div>

        {orderNumber && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Order Number</p>
            <p className="font-semibold text-lg">{orderNumber}</p>
          </div>
        )}

        {total && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Order Total</p>
            <p className="font-semibold text-2xl text-[#F5A759]">
              ${total.toFixed(2)} {currency}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <a
            href="/account/orders"
            className="block w-full bg-[#F5A759] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#E55A00] transition-colors"
          >
            View Order Details
          </a>
          <a
            href="/collections"
            className="block w-full border border-[#F5A759] text-[#F5A759] py-3 px-4 rounded-lg font-semibold hover:bg-[#F5A759] hover:text-white transition-colors"
          >
            Continue Shopping
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            You will receive an email confirmation shortly with your order details and tracking information.
          </p>
        </div>
      </div>
    </div>
  );
}
