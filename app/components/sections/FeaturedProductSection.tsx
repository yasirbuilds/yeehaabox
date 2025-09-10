import {Image} from '@shopify/hydrogen';
import {useState, useEffect} from 'react';
import {Link} from '@remix-run/react';
import {ProductPrice} from '../ProductPrice';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';

interface ProductNode {
  id: string;
  title: string;
  handle: string;
  variants: {
    nodes: Array<{
      availableForSale: boolean;
      compareAtPrice?: MoneyV2 | null;
      price: MoneyV2;
    }>;
  };
  featuredImage: {
    url: string;
    altText?: string;
  };
  priceRange: {
    minVariantPrice: MoneyV2;
  };
}

interface FeaturedProductSectionProps {
  data: {node: ProductNode}[];
}

const FeaturedProductSection: React.FC<FeaturedProductSectionProps> = ({
  data,
}) => {
  const [Marquee, setMarquee] = useState<any>(null);

  useEffect(() => {
    import('react-fast-marquee').then((mod) => {
      setMarquee(() => mod.default);
    });
  }, []);

  return (
    <section className="bg-[#F5A759] py-12 text-white">
      <h2 className="md:text-[42px] text-4xl uppercase text-center !mb-8">
        Featured products
      </h2>

      <div className="grid md:grid-cols-3 grid-cols-2 gap-5 md:w-8/12 w-11/12 mx-auto">
        {data?.map((item) => (
          <Link
            to={`/products/${item.node.handle}`}
            key={item.node.id}
            className="relative group"
          >
            <div className="h-full flex flex-col">
              <div className="bg-white flex items-center relative md:h-[350px] h-[180px]">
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
              </div>
              <div className="mt-2.5">
                <h4 className="md:text-xl text-base font-semibold mb-1 uppercase text-white">
                  {item.node.title}
                </h4>
                <p className="!mb-3">
                  <ProductPrice
                    price={item.node.variants.nodes[0]?.price || item.node.priceRange.minVariantPrice}
                    compareAtPrice={item.node.variants.nodes[0]?.compareAtPrice}
                    className="text-white"
                  />
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {Marquee ? (
        <Marquee autoFill speed={50}>
          <div className="flex items-center mx-4">
            <h2 className="md:text-[140px] text-[60px] uppercase">Yeehaa Box</h2>
            <Image
              src="/Images/Dot_Img.svg"
              alt=""
              width={18}
              height={18}
              className="mx-8"
            />
            <h2 className="md:text-[140px] text-[60px] uppercase">Yeehaa Box</h2>
            <Image
              src="/Images/Dot_Img.svg"
              alt=""
              width={16}
              height={16}
              className="mx-8"
            />
            <h2 className="md:text-[140px] text-[60px] uppercase">Yeehaa Box</h2>
            <Image
              src="/Images/Dot_Img.svg"
              alt=""
              width={16}
              height={16}

              className="mx-8"
            />
          </div>
        </Marquee>
      ) : (
        <div className="mt-12 h-[140px] flex items-center">
          <div className="flex items-center mx-4">
            <h2 className="md:text-[140px] text-[60px] uppercase">Yeehaa Box</h2>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedProductSection;
             