import { Image } from '@shopify/hydrogen';
import { ProductPrice } from './ProductPrice';
import { Link } from '@remix-run/react';

export function ProductQuickViewModal({ product, open, onClose }: {
  product: any;
  open: boolean;
  onClose: () => void;
}) {
  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40">
      <div className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full mx-4 p-6 animate-slide-in-left">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/80 rounded-full p-2 text-[#FD6E0E] hover:bg-[#FD6E0E] hover:text-white transition"
          aria-label="Close"
        >
          <svg width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/2 w-full flex items-center justify-center">
            <Image
              src={product.featuredImage?.url}
              alt={product.featuredImage?.altText || product.title}
              className="object-contain w-full h-[250px] md:h-[350px]"
            />
          </div>
          <div className="md:w-1/2 w-full flex flex-col justify-center">
            <h2 className="text-2xl text-black font-bold !mb-2 uppercase">{product.title}</h2>
            <ProductPrice
              price={product.variants.nodes[0]?.price || product.priceRange.minVariantPrice}
              compareAtPrice={product.variants.nodes[0]?.compareAtPrice}
              className="text-[#FD6E0E] text-xl !mb-2"
            />
            <p className="text-sm !text-gray-600 !mb-4">{product.description?.slice(0, 120) || ''}...</p>
            <Link to={`/products/${product.handle}`}>
              <button className="bg-[#FD6E0E] text-white px-6 py-2 rounded uppercase font-semibold">
                View Full Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
          