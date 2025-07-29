import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {Link, useLoaderData, type MetaFunction} from '@remix-run/react';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  Image,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductForm} from '~/components/ProductForm';
import HeroSection from '~/components/sections/HeroSection';
import RelatedProductSection from '~/components/sections/RelatedProductSection';
import {COLLECTION_PRODUCTS_QUERY} from '~/lib/queries';
import TestimonialsSection from '~/components/sections/TestimonialSection';
import ProductInformationSection from '~/components/sections/ProductInformationSection';
import RichTextRenderer from '~/components/RichTextRendrer';
import {useState} from 'react';
import TrainingTipSection from '~/components/sections/TrainingTipSection';
import WhyMorganSection from '~/components/sections/WhyMorganSection';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const product = data?.product;
  const productTitle = product?.title ?? '';
  const productDescription = product?.seo?.description || product?.description || `${productTitle} - Premium boxing equipment from Australia's leading sports gear retailer.`;
  
  return [
    {title: `${productTitle} | YeehaaBox Australia - Premium Boxing Equipment`},
    {
      name: 'description',
      content: `${productDescription} Australian owned and operated. Fast shipping across Australia. Shop premium boxing gear in Sydney and nationwide.`,
    },
    {
      name: 'keywords',
      content: `${productTitle}, boxing equipment australia, gym gear sydney, australian boxing store, premium boxing gloves, fitness equipment australia, yeehaa box`,
    },
    {
      rel: 'canonical',
      href: `https://www.yeehaabox.com/products/${data?.product.handle}`,
    },
    {property: 'og:title', content: `${productTitle} | YeehaaBox Australia`},
    {property: 'og:description', content: productDescription},
    {property: 'og:type', content: 'product'},
    {property: 'og:url', content: `https://www.yeehaabox.com/products/${data?.product.handle}`},
    {property: 'og:image', content: product?.media?.nodes?.[0]?.image?.url || 'https://yeehaabox.com/Images/Logo.png'},
    {property: 'og:image:alt', content: product?.media?.nodes?.[0]?.image?.altText || productTitle},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: `${productTitle} | YeehaaBox Australia`},
    {name: 'twitter:description', content: productDescription},
    {name: 'twitter:image', content: product?.media?.nodes?.[0]?.image?.url || 'https://yeehaabox.com/Images/Logo.png'},
  ];
};

export async function loader(args: LoaderFunctionArgs) {
  const {context, params, request} = args;
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  // Removed separate PRODUCT_COLLECTIONS_QUERY call and use only PRODUCT_QUERY
  const {product} = await storefront.query(PRODUCT_QUERY, {
    variables: {handle, selectedOptions: getSelectedProductOptions(request)},
  });

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  // Get collection handle from the product object returned in PRODUCT_QUERY
  const collectionHandle = product.collections?.nodes[0]?.handle;
  let relatedProducts = [];
  if (collectionHandle) {
    const relatedProductsResponse = await storefront.query(
      COLLECTION_PRODUCTS_QUERY,
      {
        variables: {handle: collectionHandle, first: 8}, // Get more products to filter current one
      },
    );

    // Filter out the current product from related products
    const allProducts =
      relatedProductsResponse.collection?.products?.edges || [];
    relatedProducts = allProducts.filter(
      (item: any) => item.node.id !== product.id,
    );
  }

  return {
    product,
    collection: product.collections?.nodes[0] || null,
    relatedProducts,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context, params}: LoaderFunctionArgs) {
  // Put any API calls that is not critical to be available on first page render
  // For example: product reviews, product recommendations, social feeds.

  return {};
}

export default function Product() {
  const {product, relatedProducts} = useLoaderData<typeof loader>();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    0,
  );

  // MetaFields
  const metafieldsArray =
    (product?.metafields &&
      product?.metafields?.map((metafield: any) => ({
        key: metafield?.key,
        value: metafield?.value ? JSON?.parse(metafield?.value) : '',
      }))) ||
    [];

  const validMetafields = metafieldsArray.filter(
    (metafield: any) => metafield.value && metafield.value !== '',
  );

  // Optimistically selects a variant with given available variant information
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  // Get the product options array
  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  // Calculate discount information
  const calculateDiscount = () => {
    if (!selectedVariant?.price || !selectedVariant?.compareAtPrice) {
      return null;
    }

    const currentPrice = parseFloat(selectedVariant.price.amount);
    const originalPrice = parseFloat(selectedVariant.compareAtPrice.amount);

    if (originalPrice <= currentPrice) {
      return null;
    }

    const savings = originalPrice - currentPrice;
    const discountPercentage = Math.round((savings / originalPrice) * 100);

    return {
      percentage: discountPercentage,
      amount: savings,
      currency: selectedVariant.price.currencyCode,
    };
  };

  const discountInfo = calculateDiscount();

  const {title, descriptionHtml, collections, media} = product;

  const mediaImages = media?.nodes || [];

  const filteredRelatedProducts = relatedProducts.filter(
    (item: any) => item.node.id !== product.id,
  );

  // Check if we have enough related products to show the section
  const hasRelatedProducts = filteredRelatedProducts.length > 0;

  return (
    <>
      <div className="mt-20 mb-16 px-4 md:px-16 flex flex-col md:flex-row justify-between gap-10">
        <div className="flex flex-col-reverse md:flex-row gap-3 md:w-[65%] w-full">
          <div className="w-full md:w-[19%]">
            <div className="grid md:grid-cols-1 grid-cols-4 md:gap-3 gap-1.5">
              {mediaImages.slice(0, 4).map((media: any, index: number) => (
                <div
                  key={index}
                  className={`col-span-1 border border-[#DEDEDE] p-2 cursor-pointer ${
                    selectedImageIndex === index ? 'border-[#FFAB00]' : ''
                  }`}
                  onClick={() => setSelectedImageIndex(index)}
                >
                  <Image
                    data={media.image}
                    alt={media.image.altText || 'Product Image'}
                    className="object-contain md:h-[160px] h-[80px]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:w-[81%] border border-[#DEDEDE] p-4 relative">
            <Image
              data={
                mediaImages[selectedImageIndex]?.image || selectedVariant?.image
              }
              alt={
                mediaImages[selectedImageIndex]?.image?.altText ||
                selectedVariant?.image?.altText ||
                'Product Image'
              }
              className="object-contain md:h-[700px] h-[400px]"
            />
            {/* Made in Australia Tag */}
            <div className="absolute top-6 left-6 bg-[#FD6E0E  border border-[#FD6E0E] rounded-full flex flex-col items-center justify-center gap-1 md:w-[100px] md:h-[100px] w-[80px] h-[80px]">
              <div className="">
                <Image
                  src="/Images/Flag.png"
                  alt="Flag"
                  width={25}
                  height={16}
                />
              </div>
              <span className="md:text-sm text-xs font-semibold text-center leading-tight text-[#FD6E0E]">
                Australian Owned & Operated
              </span>
            </div>
          </div>
        </div>

        <div className="product-main md:w-[35%] w-full">
          <div className="!text-[#6B6B6B] text-sm mb-5">
            <Link to="/" className="!text-[#6B6B6B]">
              HOME
            </Link>{' '}
            / <span>PRODUCTS /</span> <span>{title}</span>
          </div>
          <h1 className="md:text-3xl text-2xl uppercase">{title}</h1>
          {product.collections?.nodes[0] && (
            <p className="text-[#6B6B6B] !pt-2.5 uppercase">
              {collections.nodes[0].title}
            </p>
          )}
          {/* Show SKU if available */}
          {selectedVariant?.sku && (
            <p className="text-xs text-gray-500 mt-1">
              SKU: <span className="font-mono">{selectedVariant.sku}</span>
            </p>
          )}
          <div className="flex justify-between items-center mt-5">
            <div className="flex flex-col">
              <ProductPrice
                price={selectedVariant?.price}
                compareAtPrice={selectedVariant?.compareAtPrice}
                className="text-[#FFAB00] text-xl"
              />
              {/* {discountInfo && (
                <p className="text-green-600 font-medium text-sm mt-2">
                  You Save {discountInfo.percentage}% ($
                  {discountInfo.amount.toFixed(2)})
                </p>
              )} */}
            </div>
            <div className="md:flex items-center gap-1.5 hidden">
              <Image
                src="/Images/Star_Fill.svg"
                alt="Rating"
                width={13}
                height={13}
              />
              <Image
                src="/Images/Star_Fill.svg"
                alt="Rating"
                width={13}
                height={13}
              />
              <Image
                src="/Images/Star_Fill.svg"
                alt="Rating"
                width={13}
                height={13}
              />
              <Image
                src="/Images/Star_Fill.svg"
                alt="Rating"
                width={13}
                height={13}
              />
              <Image
                src="/Images/Star_Fill.svg"
                alt="Rating"
                width={13}
                height={13}
              />
              <p className="text-sm">
                {metafieldsArray.find((mf: any) => mf.key === 'product_rating')
                  ?.value || '5.0'}
              </p>
            </div>
          </div>
          <br />
          {validMetafields.length > 0 && (
            <div className="mt-4">
              {validMetafields.map((mf: any) => (
                <div key={mf.key}>
                  {typeof mf.value === 'object' ? (
                    <RichTextRenderer
                      content={
                        mf.value.type === 'root' ? mf.value.children : mf.value
                      }
                    />
                  ) : (
                    <p className="text-sm">{/* {mf.value} */}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          <br />
          <ProductForm
            productOptions={productOptions}
            selectedVariant={selectedVariant}
            setSelectedImageIndex={setSelectedImageIndex}
          />
          <br />
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <div className="mt-6 flex flex-col items-center w-[250px] mx-auto bg-gray-200 p-2 rounded-lg">
              <Image
                src="/Images/afterpay.webp"
                alt="afterpay_logo"
                className="object-contain bg-[#b2fce4] md:w-[240px] !py-2 px-8 !rounded-lg"
              />
              <div className="text-2xl text-center mt-3">
                <p> 4 x</p>
                <span className="text-black font-semibold">
                  {selectedVariant?.price
                    ? ` $${(parseFloat(selectedVariant.price.amount) / 4).toFixed(2)} ${selectedVariant.price.currencyCode} `
                    : ' $0.00 AUD '}
                </span>
              </div>
            </div>
            <div className="mt-6 flex flex-col items-center w-[250px] mx-auto bg-gray-200 p-2 rounded-lg">
              <Image
                src="/Images/zip.webp"
                alt="afterpay_logo"
                className="object-contain bg-[#ffffff] md:w-[240px] !py-1.5 px-16 !rounded-lg"
              />
              <div className="text-2xl text-center mt-3">
                <p> From</p>
                <span className="text-black font-semibold">$10/week</span>
              </div>
            </div>
          </div>
        </div>
        <Analytics.ProductView
          data={{
            products: [
              {
                id: product.id,
                title: product.title,
                price: selectedVariant?.price.amount || '0',
                vendor: product.vendor,
                variantId: selectedVariant?.id || '',
                variantTitle: selectedVariant?.title || '',
                quantity: 1,
              },
            ],
          }}
        />
      </div>
      <ProductInformationSection descriptionHtml={descriptionHtml} />
      {hasRelatedProducts && (
        <RelatedProductSection data={filteredRelatedProducts} />
      )}
      <TrainingTipSection />
      <WhyMorganSection />
      <TestimonialsSection />
    </>
  );
}

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
` as const;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    collections(first: 1) {
      nodes {
        title
        handle
      }
    }
    media(first: 10) {
      nodes {
        ... on MediaImage {
          image {
            id
            url
            altText
            width
            height
          }
        }
      }
    }
    metafields(identifiers: [
      { namespace: "custom", key: "short_description" }
      { namespace: "custom", key: "product_rating" }
    ]) {
      key
      value
    }
    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
` as const;
