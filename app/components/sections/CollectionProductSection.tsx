import {useState, useCallback, useEffect, useRef} from 'react';
import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';

interface Product {
  id: string;
  title: string;
  handle: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  images: {
    edges: {
      node: {
        url: string;
        altText?: string;
        width?: number;
        height?: number;
      };
    }[];
  };
  options: {
    id: string;
    name: string;
    values: string[];
  }[];
  variants: {
    edges: {
      node: {
        id: string;
        availableForSale: boolean;
        selectedOptions: {
          name: string;
          value: string;
        }[];
      };
    }[];
  };
}

interface Collection {
  id: string;
  title: string;
  handle: string;
  products: {
    edges: {
      node: Product;
    }[];
  };
}

interface CollectionProductSectionProps {
  data: {
    boxingGloves: Collection;
    balls: Collection;
    racks: Collection;
    riser: Collection;
    keychain: Collection;
    airPad: Collection;
  };
}

const CollectionProductSection: React.FC<CollectionProductSectionProps> = ({
  data,
}) => {
  const collections = [
    {
      key: 'boxingGloves',
      label: 'Boxing Gloves',
      collection: data?.boxingGloves,
    },
    {key: 'balls', label: 'Balls', collection: data?.balls},
    {key: 'racks', label: 'Racks', collection: data?.racks},
    {key: 'riser', label: 'Riser', collection: data?.riser},
    {key: 'keychain', label: 'Keychain', collection: data?.keychain},
    {key: 'airPad', label: 'Air Pad', collection: data?.airPad},
  ];

  const [activeCollection, setActiveCollection] = useState(collections[0]);

  const currentProducts = activeCollection?.collection?.products?.edges || [];

  // Embla carousel hooks for mobile: buttons carousel and products carousel
  const [emblaButtonsRef, emblaButtonsApi] = useEmblaCarousel({
    containScroll: 'trimSnaps',
    dragFree: true,
    align: 'start',
  });
  const [emblaProductsRef, emblaProductsApi] = useEmblaCarousel({
    containScroll: 'trimSnaps',
    dragFree: false,
    align: 'start',
    slidesToScroll: 1,
  });

  const getColorVariants = (product: Product) => {
    const colorOption = product.options?.find(
      (option) => option.name.toLowerCase() === 'color',
    );
    return colorOption?.values || [];
  };

  const ProductCard = ({product}: {product: Product}) => {
    const [isHovered, setIsHovered] = useState(false);
    const images = product.images.edges;
    const primaryImage = images[0]?.node;
    const hoverImage = images[1]?.node || primaryImage;
    const colorVariants = getColorVariants(product);

    return (
      <div className="group embla__slide"> 
        <Link to={`/products/${product.handle}`}>
          <div
            className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square mb-4"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {primaryImage && (
              <Image
                src={isHovered ? hoverImage.url : primaryImage.url}
                alt={primaryImage.altText || product.title}
                className="w-full h-full object-cover transition-opacity duration-300"
                width={400}
                height={400}
              />
            )}
          </div>
        </Link>

        <div className="space-y-2">
          <h3
            className="text-lg font-medium text-gray-900 overflow-hidden !capitalize"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {product.title}
          </h3>

          <div className="flex justify-between items-center mt-2">
            <p className="text-xl font-semibold text-gray-900">
              ${product.priceRange.minVariantPrice.amount}{' '}
              {product.priceRange.minVariantPrice.currencyCode}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="py-12 mx-4 md:mx-12 overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div className="flex flex-col gap-2 mb-6 md:mb-0">
          <h2 className="md:text-[42px] text-4xl">Our Bestsellers</h2>
          <p className="text-[#0C0E12]/65">
            Handpicked favorites loved by thousands of customers.
          </p>
        </div>
          {/* Desktop buttons (unchanged) */}
          <div className="hidden md:flex flex-wrap gap-4">
            {collections.map((collection) => (
              <button
                key={collection.key}
                onClick={() => setActiveCollection(collection)}
                className={`py-2 px-6 rounded-full border transition-colors ${
                  activeCollection.key === collection.key
                    ? 'bg-black text-white'
                    : 'border-[#0C0E121F] hover:border-black'
                }`}
              >
                {collection.label}
              </button>
            ))}
          </div>

          {/* Mobile: embla carousel for buttons */}
          <div className="md:hidden w-full">
            <div className="embla" ref={emblaButtonsRef}>
              <div className="embla__container flex gap-3 px-2">
                {collections.map((collection) => (
                  <div className="embla__slide" key={collection.key}>
                    <button
                      onClick={() => setActiveCollection(collection)}
                      className={`py-2 px-5 rounded-full border transition-colors whitespace-nowrap ${
                        activeCollection.key === collection.key
                          ? 'bg-black text-white'
                          : 'border-[#0C0E121F] hover:border-black'
                      }`}
                    >
                      {collection.label}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
      </div>

      {currentProducts.length > 0 ? (
        <>
          {/* Mobile: embla carousel for products */}
          <div className="md:hidden mb-6">
            <div className="embla" ref={emblaProductsRef}>
              <div className="embla__container flex gap-6 px-4">
                {currentProducts.map(({node: product}) => (
                  <div className="embla__slide min-w-[70%]" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop: unchanged grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {currentProducts.map(({node: product}) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="flex justify-center">
            <Link to={`/collections/${activeCollection.collection?.handle}`}>
              <button className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors">
                See More Products
              </button>
            </Link>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">
            No products found for this collection.
          </p>
        </div>
      )}
    </section>
  );
};

export default CollectionProductSection;
