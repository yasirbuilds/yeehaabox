import {redirect, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, Link, type MetaFunction} from '@remix-run/react';
import {
  getPaginationVariables,
  Image,
  Money,
  Analytics,
} from '@shopify/hydrogen';
import type {ProductItemFragment} from 'storefrontapi.generated';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';
import {useVariantUrl} from '~/lib/variants';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import HeroSection from '~/components/sections/HeroSection';
import {ProductPrice} from '~/components/ProductPrice';
import CollectionContent from '~/components/CollectionContent';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/components/ui/Accordion';
import {
  AppliedFilter,
  DefaultFilter,
  getAppliedFilters,
  getFiltersFromParam,
  PriceRangeFilter,
} from '~/lib/filter';
import {FILTER_QUERY} from '~/lib/queries';
import {Filter} from '@shopify/hydrogen/storefront-api-types';
import {useState, useEffect} from 'react';
import IconClose from '~/components/icons/IconClose';
import {getGoogleVerification} from '~/lib/seoData';
import {trackCollectionView} from '~/lib/analytics';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const collection = data?.collection;
  const collectionTitle = collection?.title ?? '';
  const collectionDescription = collection?.description || `Shop premium ${collectionTitle.toLowerCase()} at Yeehaa Box Australia. Professional-grade boxing and fitness equipment with fast Australia-wide shipping. Australian owned and operated with quality guaranteed.`;
  
  return [
    {title: `${collectionTitle} Collection | Yeehaa Box Australia - Premium Boxing Equipment`},
    getGoogleVerification(),
    {
      rel: 'canonical',
      href: `https://www.yeehaabox.com/collections/${collection?.handle}`,
    },
    {
      name: 'description',
      content: `${collectionDescription} Browse our complete ${collectionTitle.toLowerCase()} collection with detailed product information, specifications, and Australian warranty coverage.`,
    },
    {
      name: 'keywords',
      content: `${collectionTitle.toLowerCase()}, boxing equipment australia, gym gear sydney, australian boxing store, fitness equipment collection, yeehaa box australia, professional training equipment`,
    },
    {property: 'og:title', content: `${collectionTitle} Collection | Yeehaa Box Australia`},
    {property: 'og:description', content: collectionDescription},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: `https://www.yeehaabox.com/collections/${collection?.handle}`},
    {property: 'og:image', content: 'https://yeehaabox.com/Images/Col_Ban_1.webp'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: `${collectionTitle} Collection | Yeehaa Box Australia`},
    {name: 'twitter:description', content: collectionDescription},
  ];
};

export async function loader(args: LoaderFunctionArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({
  context,
  params,
  request,
}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 9,
  });

  if (!handle) {
    throw redirect('/collections');
  }

  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);

  const {filters} = await getFiltersFromParam(searchParams);

  const [{collection}] = await Promise.all([
    storefront.query(COLLECTION_QUERY, {
      variables: {handle, filters, ...paginationVariables},
      // Add other queries here, so that they are loaded in parallel
    }),
  ]);

  const filtersData = await storefront.query(FILTER_QUERY, {
    variables: {handle},
  });

  const availableFilters = filtersData?.collection?.products?.filters || [];

  const appliedFilters = getAppliedFilters({
    collection,
    searchParams,
  });

  if (!collection) {
    throw new Response(`Collection ${handle} not found`, {
      status: 404,
    });
  }

  return {collection, filters: availableFilters, appliedFilters};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: LoaderFunctionArgs) {
  return {};
}

export default function Collection() {
  const {collection, filters, appliedFilters} = useLoaderData<typeof loader>();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Track collection view for Google Analytics
  useEffect(() => {
    if (collection) {
      trackCollectionView(collection);
    }
  }, [collection?.id]);

  // const isCategoryPage = collections?.nodes?.some(
  //   (col: any) =>
  //     col.handle === collection.handle &&
  //     col.categoryMetafield?.value === 'true',
  // );

  // const shouldShowFilter = (filter: any) => {
  //   if (isCategoryPage && filter.label.toLowerCase().includes('category')) {
  //     return false;
  //   }
  //   return filter?.id !== 'filter.p.m.custom.count';
  // };

  // Sort products by availability (in-stock first)
  const sortedProducts = {
    ...collection.products,
    nodes: [...collection.products.nodes].sort((a, b) => {
      // Both in-stock or both out-of-stock - maintain original order
      if (
        (a.availableForSale && b.availableForSale) ||
        (!a.availableForSale && !b.availableForSale)
      ) {
        return 0;
      }
      if (a.availableForSale && !b.availableForSale) {
        return -1;
      }
      return 1;
    }),
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Get hero image based on category
  const getHeroImage = (cat: string) => {
    switch (cat) {
      case 'pets':
        return '/image/pet_cat.jpg';
      case 'fitness':
        return '/image/Fitness_Ban.jpg';
      case 'furniture':
        return '/image/Home_Hero_3.jpg';
      default:
        return '/Images/Shop_Hero.jpg';
    }
  };

  const category = collection.categoryMetafield?.value?.toLowerCase() || '';

  return (
    <>
      {/* <HeroSection heading={collection?.title} backgroundImage={getHeroImage(category)} 
      height='md:h-[400px] h-[300px]'
      /> */}

      <div className='md:h-[200px] h-[100px] flex md:items-center items-end justify-center'>
        <h1 className='md:text-6xl text-3xl text-[#F5A759]'>
          {collection?.title}
        </h1>
      </div>
      <div className="py-12 px-4 md:px-16">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:w-[20%] hidden md:block">
            <Accordion defaultValue={filters[0]?.id ?? ''} type="single">
              {filters.map((filter: any) => {
                return (
                  <div key={filter.id}>
                    {filter?.id !== 'filter.p.m.custom.count' && (
                      <AccordionItem
                        className="last:border-b-0"
                        value={filter.id}
                      >
                        <AccordionTrigger>{filter.label}</AccordionTrigger>
                        <AccordionContent>
                          <ul className="py-2" key={filter.id}>
                            {filter.values?.map((option: any) => {
                              return (
                                <li className="pb-4" key={option.id}>
                                  {filterMarkup(filter, option, appliedFilters)}
                                </li>
                              );
                            })}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </div>
                );
              })}
            </Accordion>
          </div>
          <button
            className="mb-4 w-full py-2.5 mt-5 font-semibold text-[#F5A759] border border-[#F5A759] xl:hidden"
            onClick={toggleSidebar}
          >
            Search Filter
          </button>
          <div className="collection md:w-[80%] w-full">
            <PaginatedResourceSection
              connection={collection?.products}
              resourcesClassName="collections-gri grid xl:grid-cols-3 gap-4"
            >
              {({node: product, index}) => (
                <ProductItem
                  key={(product as any).id}
                  product={product as any}
                  loading={index < 8 ? 'eager' : undefined}
                />
              )}
            </PaginatedResourceSection>
            <Analytics.CollectionView
              data={{
                collection: {
                  id: collection.id,
                  handle: collection.handle,
                },
              }}
            />

            {/* Collection Content Section */}
            <CollectionContent collection={collection} />

            <div
              className={`fixed inset-y-0 left-0 w-64 md:w-1/2 bg-white z-50 transform transition-transform duration-300 ease-in-out ${
                isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
              }`}
            >
              <div className="p-5 flex items-center justify-between border-b border-gray-400">
                <h3 className="text-2xl">Filters</h3>
                <button onClick={toggleSidebar} className="text-2xl font-bold">
                  <IconClose />
                </button>
              </div>
              <div className="space-y-5 px-3">
                <Accordion defaultValue={filters[0]?.id ?? ''} type="single">
                  {filters.map((filter: any) => {
                    return (
                      <div key={filter.id}>
                        {filter?.id !== 'filter.p.m.custom.count' && (
                          <AccordionItem
                            className="last:border-b-0"
                            value={filter.id}
                          >
                            <AccordionTrigger>{filter.label}</AccordionTrigger>
                            <AccordionContent>
                              <ul className="py-2" key={filter.id}>
                                {filter.values?.map((option: any) => {
                                  return (
                                    <li className="pb-4" key={option.id}>
                                      {filterMarkup(
                                        filter,
                                        option,
                                        appliedFilters,
                                      )}
                                    </li>
                                  );
                                })}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        )}
                      </div>
                    );
                  })}
                </Accordion>
              </div>
            </div>
            {isSidebarOpen && (
              <div
                className="fixed inset-0 bg-black/40 z-40"
                onClick={toggleSidebar}
              ></div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function ProductItem({
  product,
  loading,
}: {
  product: ProductItemFragment & {
    availableForSale?: boolean;
    variants?: {
      nodes: Array<{
        id: string;
        availableForSale: boolean;
        compareAtPrice?: MoneyV2 | null;
        price: MoneyV2;
      }>;
    };
  };
  loading?: 'eager' | 'lazy';
}) {
  const variantUrl = useVariantUrl(product.handle);
  const firstVariant = product.variants?.nodes?.[0];
  
  // Calculate discount percentage
  const discountPercentage = firstVariant?.compareAtPrice?.amount && firstVariant?.price?.amount
    ? Math.round(((parseFloat(firstVariant.compareAtPrice.amount) - parseFloat(firstVariant.price.amount)) / parseFloat(firstVariant.compareAtPrice.amount)) * 100)
    : null;
  
  return (
    <Link
      className="product-item mb-6"
      key={product.id}
      prefetch="intent"
      to={variantUrl}
    >
      <div className="border border-[#DEDEDE] p-4 h-[400px] flex items-center justify-center overflow-hidden relative">
        {product.featuredImage && (
          <Image
            alt={product.featuredImage.altText || product.title}
            data={product.featuredImage}
            className="object-contain w-full h-full max-w-full max-h-[360px]"
          />
        )}
        {product.availableForSale === false && (
          <div className="absolute top-2 right-2 bg-[#F5A759] flex justify-center items-center w-fit text-white text-sm px-3 py-1">
            Sold Out
          </div>
        )}
        {discountPercentage && discountPercentage > 0 && (
          <div className="absolute top-2 left-2 bg-orange-200 text-orange-800 font-semibold text-sm px-2 py-1 rounded-full">
            {discountPercentage}% OFF
          </div>
        )}
      </div>
      <h4 className="md:text-xl text-lg font-semibold text-[#171414] mb-1 uppercase mt-3">
        {product.title}
      </h4>
      <div className="text-[#6B6B6B] md:text-base">
        <ProductPrice
          price={firstVariant?.price || product.priceRange.minVariantPrice}
          compareAtPrice={firstVariant?.compareAtPrice}
        />
      </div>
    </Link>
  );
}

const filterMarkup = (
  filter: Filter,
  option: Filter['values'][0],
  appliedFilters: AppliedFilter[],
) => {
  switch (filter.id) {
    case 'filter.v.price':
      return <PriceRangeFilter appliedFilters={appliedFilters} />;

    default:
      return <DefaultFilter appliedFilters={appliedFilters} option={option} />;
  }
};

const PRODUCT_ITEM_FRAGMENT = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment ProductItem on Product {
    id
    handle
    title
    availableForSale
    variants(first: 1) {
      nodes {
        id
        availableForSale
        compareAtPrice {
          ...MoneyProductItem
        }
        price {
          ...MoneyProductItem
        }
      }
    }
    featuredImage {
      id
      altText
      url
      width
      height
    }
    priceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
      maxVariantPrice {
        ...MoneyProductItem
      }
    }
  }
` as const;

// NOTE: https://shopify.dev/docs/api/storefront/2022-04/objects/collection
export const COLLECTION_QUERY = `#graphql
  ${PRODUCT_ITEM_FRAGMENT}
  query Collection(
    $handle: String!
    $filters: [ProductFilter!]
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      categoryMetafield: metafield(namespace: "custom", key: "Category") {
        value
      }
      faqs: metafield(namespace: "custom", key: "faqs") {
        value
      }
      products(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor,
        filters: $filters
      ) {
        filters {
          id
          label
          type
          values {
            id
            label
            count
            input
          }
        }
        nodes {
          ...ProductItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
      }
    }
  }
` as const;
