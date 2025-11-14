import {useState, useCallback, useEffect, useRef} from 'react';
import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';
import {motion, AnimatePresence} from 'framer-motion';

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
        compareAtPrice?: {
          amount: string;
          currencyCode: string;
        } | null;
        price: {
          amount: string;
          currencyCode: string;
        };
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
    beds: Collection;
    petBeds: Collection;
    diningTables: Collection;
    toys: Collection;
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
    {key: 'beds', label: 'Beds', collection: data?.beds},
    {key: 'dining-tables', label: 'Dining Tables', collection: data?.diningTables},
    {key: 'toys', label: 'Toys', collection: data?.toys},
    {key: 'petBeds', label: 'Pet Beds', collection: data?.petBeds},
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

    // Calculate discount percentage
    const firstVariant = product.variants.edges[0]?.node;
    const discountPercentage = firstVariant?.compareAtPrice?.amount && firstVariant?.price?.amount
      ? Math.round(((parseFloat(firstVariant.compareAtPrice.amount) - parseFloat(firstVariant.price.amount)) / parseFloat(firstVariant.compareAtPrice.amount)) * 100)
      : null;

    return (
      <motion.div 
        className="group embla__slide"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      > 
        <Link to={`/products/${product.handle}`}>
          <motion.div
            className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square mb-4"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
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
            {/* Discount Badge */}
            {discountPercentage && discountPercentage > 0 && (
              <div className="absolute top-2 left-2 bg-orange-200 text-orange-800 font-semibold text-sm px-2 py-1 rounded-full">
                {discountPercentage}% OFF
              </div>
            )}
          </motion.div>
        </Link>

        <div className="space-y-2">
          <motion.h3
            className="text-lg font-medium text-gray-900 overflow-hidden"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            {product.title}
          </motion.h3>

          <motion.div 
            className="flex justify-between items-center mt-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <p className="text-xl font-semibold text-gray-900">
              ${product.priceRange.minVariantPrice.amount}{' '}
              {product.priceRange.minVariantPrice.currencyCode}
            </p>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.section 
      className="py-12 mx-4 md:mx-12 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <motion.div 
          className="flex flex-col gap-2 mb-6 md:mb-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="md:text-[42px] text-3xl">Our Bestsellers</h2>
          <p className="text-[#0C0E12]/65">
            Handpicked favorites loved by thousands of customers.
          </p>
        </motion.div>
          {/* Desktop buttons (unchanged) */}
          <motion.div 
            className="hidden md:flex flex-wrap gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {collections.map((collection, index) => (
              <motion.button
                key={collection.key}
                onClick={() => setActiveCollection(collection)}
                className={`py-2 px-6 rounded-full border transition-colors ${
                  activeCollection.key === collection.key
                    ? 'bg-black text-white'
                    : 'border-[#0C0E121F] hover:border-black'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.5 + (index * 0.1)
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {collection.label}
              </motion.button>
            ))}
          </motion.div>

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
          <div className="hidden md:grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            {currentProducts.slice(0, 5).map(({node: product}) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <motion.div 
            className="flex justify-center mt-16 md:mt-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to={`/collections/${activeCollection.collection?.handle}`}>
              <motion.button 
                className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                See More Products
              </motion.button>
            </Link>
          </motion.div>
        </>
      ) : (
        <motion.div 
          className="text-center py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-500">
            No products found for this collection.
          </p>
        </motion.div>
      )}
    </motion.section>
  );
};

export default CollectionProductSection;
