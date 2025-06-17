import {type FetcherWithComponents} from '@remix-run/react';
import {CartForm, type OptimisticCartLineInput, useAnalytics} from '@shopify/hydrogen';

export function AddToCartButton({
  analytics,
  children,
  disabled,
  lines,
  onClick,
}: {
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: Array<OptimisticCartLineInput>;
  onClick?: () => void;
}) {  const shopifyAnalytics = useAnalytics();
  
  return (
    <div className='w-full'>
    <CartForm route="/cart" inputs={{lines}} action={CartForm.ACTIONS.LinesAdd}>
      {(fetcher: FetcherWithComponents<any>) => (
        <>
          <input
            name="analytics"
            className='bg-black'
            type="hidden"
            value={JSON.stringify(analytics)}
          />
          <button
            type="submit"
            className='bg-black text-white py-[10px] px-10 cursor-pointer w-full'
            onClick={(e) => {
              // Publish analytics event for add to cart
              shopifyAnalytics.publish('product_added_to_cart', {
                productVariants: lines,
              });
              
              // Call the original onClick if provided
              if (onClick) onClick();
            }}
            disabled={disabled ?? fetcher.state !== 'idle'}
          >
            {children}
          </button>
        </>
      )}
    </CartForm>
    </div>
  );
}
