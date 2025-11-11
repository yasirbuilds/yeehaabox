import {type FetcherWithComponents} from '@remix-run/react';
import {CartForm, type OptimisticCartLineInput} from '@shopify/hydrogen';
import {trackAddToCart} from '~/lib/analytics';
import {trackMetaAddToCart} from './MetaPixel';

export function AddToCartButton({
  analytics,
  children,
  disabled,
  lines,
  onClick,
  product,
  selectedVariant,
}: {
  analytics?: unknown;
  children: React.ReactNode;
  disabled?: boolean;
  lines: Array<OptimisticCartLineInput>;
  onClick?: () => void;
  product?: any;
  selectedVariant?: any;
}) {
  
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
              // Track add to cart for Google Analytics
              if (product) {
                const quantity = lines.reduce((sum, line) => sum + (line.quantity || 1), 0);
                trackAddToCart(product, quantity);
              }
              
              // Track add to cart for Meta Pixel
              if (product && selectedVariant) {
                const quantity = lines.reduce((sum, line) => sum + (line.quantity || 1), 0);
                trackMetaAddToCart(product, selectedVariant, quantity);
              }
              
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
