import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {ProductPrice} from '../ProductPrice';
import {Link} from '@remix-run/react';
import {ProductQuickViewModal} from '../ProductQuickViewModal';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';
import {useState} from 'react';

interface ProductNode {
  id: string;
  title: string;
  handle: string;
  featuredImage: {
    url: string;
    altText?: string;
  };
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  variants: {
    nodes: Array<{
      availableForSale: boolean;
      compareAtPrice?: MoneyV2 | null;
      price: MoneyV2;
    }>;
  };
}

interface OurProductsSectionProps {
  data: {node: ProductNode}[];
}

const OurProductsSection: React.FC<OurProductsSectionProps> = ({data}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: 'start',
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductNode | null>(null);

  const handleQuickView = (product: ProductNode) => {
    setQuickViewProduct(product);
    setQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setQuickViewOpen(false);
    setQuickViewProduct(null);
  };

  return (
    <section className="py-12 px-4 md:px-16">
      <h2 className="md:text-[42px] text-4xl text-center md:text-start uppercase !mb-8">
        Our Products
      </h2>

      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex gap-5">
          {data.map((item, index) => (
            <Link
              to={`/products/${item.node.handle}`}
              key={index}
              className="embla__slide relative group flex-grow-0 flex-shrink-0 basis-[calc(100%/1.5)] md:basis-[calc(100%/4)] last:pr-5 h-full flex flex-col"
            >
              <div className="border border-[#DEDEDE] flex items-center relative md:h-[370px] h-[250px]">
                <Image
                  src={item.node.featuredImage.url}
                  alt={item.node.title}
                  className="object-contain w-full h-full"
                />
                {!item.node.variants.nodes[0]?.availableForSale && (
                  <div className="absolute top-2 right-0 bg-[#FD6E0E] flex justify-center items-center w-fit text-white text-sm px-3">
                    Sold Out
                  </div>
                )}
                {/* Quick View Button */}
                <button
                  type="button"
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/30"
                  onClick={e => {
                    e.preventDefault();
                    handleQuickView(item.node);
                  }}
                >
                  <span className="bg-[#FD6E0E] text-white px-4 py-2 rounded uppercase font-semibold shadow-lg">
                    Quick View
                  </span>
                </button>
              </div>
              <div className="mt-2.5">
                <h4 className="md:text-xl text-lg font-semibold text-[#171414] mb-1 uppercase">
                  {item.node.title}
                </h4>
                <p className="text-[#7F7979]">
                  <ProductPrice
                    price={item.node.variants.nodes[0]?.price || item.node.priceRange.minVariantPrice}
                    compareAtPrice={item.node.variants.nodes[0]?.compareAtPrice}
                  />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <ProductQuickViewModal
        product={quickViewProduct}
        open={quickViewOpen}
        onClose={closeQuickView}
      />
    </section>
  );
};

export default OurProductsSection;