import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {ProductPrice} from '../ProductPrice';
import {Link} from '@remix-run/react';

interface ProductNode {
  id: string;
  title: string;
  handle: string;
  featuredImage: {
    url: string;
    altText?: string;
  };
  priceRange: any;
  variants: {
    nodes: Array<{
      id: string;
      availableForSale: boolean;
      compareAtPrice?: {
        amount: string;
        currencyCode: string;
      } | null;
      price: {
        amount: string;
        currencyCode: string;
      };
    }>;
  };
}

interface RelatedProductSectionProps {
  data: {node: ProductNode}[] ;
}

const RelatedProductSection: React.FC<RelatedProductSectionProps> = ({data}) => {
  // Don't render if there are no products to show
  if (!data || data.length === 0) {
    return null;
  }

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

  return (
    <section className="py-12 px-4 md:px-16">
      <h2 className="md:text-[42px] text-4xl text-center md:text-start !mb-8">
      Related products
      </h2>

      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex gap-5">
          {data.map((item, index) => {
            // Calculate discount percentage
            const firstVariant = item.node.variants.nodes[0];
            const discountPercentage = firstVariant?.compareAtPrice?.amount && firstVariant?.price?.amount
              ? Math.round(((parseFloat(firstVariant.compareAtPrice.amount) - parseFloat(firstVariant.price.amount)) / parseFloat(firstVariant.compareAtPrice.amount)) * 100)
              : null;

            return (
              <Link
                to={`/products/${item.node.handle}`}
                key={index}
                className="embla__slide flex-grow-0 flex-shrink-0 basis-[calc(100%/1.5)] md:basis-[calc(100%/4)] last:pr-5"
              >
                <div className="h-full flex flex-col">
                  <div className="p-4 border border-[#DEDEDE] flex items-center relative md:h-[370px] h-[200px]">
                    <Image
                      src={item.node.featuredImage.url}
                      alt={item.node.title}
                      className="object-contain w-full h-full"
                    />
                    {!item.node.variants.nodes[0]?.availableForSale && (
                      <div className="absolute top-2 right-0 bg-[#F5A759] flex justify-center items-center w-fit text-white text-sm px-3">
                        Sold Out
                      </div>
                    )}
                    {discountPercentage && discountPercentage > 0 && (
                      <div className="absolute top-2 left-2 bg-orange-200 text-orange-800 font-semibold text-sm px-2 py-1 rounded-full">
                        {discountPercentage}% OFF
                      </div>
                    )}
                </div>
                <div className="mt-2.5">
                  <h4 className="md:text-xl text-lg font-semibold text-[#171414] mb-2">
                    {item.node.title}
                  </h4>

                  <p className="text-[#7F7979]">
                    <ProductPrice
                      price={item.node.priceRange.minVariantPrice}
                    />
                  </p>
                </div>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RelatedProductSection;
