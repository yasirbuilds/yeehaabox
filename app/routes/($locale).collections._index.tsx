import {useLoaderData, Link, MetaFunction} from '@remix-run/react';
import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {getPaginationVariables, Image} from '@shopify/hydrogen';
import type {CollectionFragment} from 'storefrontapi.generated';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import HeroSection from '~/components/sections/HeroSection';
import { seoData, getGoogleVerification } from '~/lib/seoData';

export const links = () => {
  return [
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/collections',
    },
  ];
};

export const meta: MetaFunction = () => {
  return [
    {title: seoData.collectionPage.title},
    getGoogleVerification(),
    {
      property: 'og:title',
      content: seoData.collectionPage.title,
    },
    {
      name: 'description',
      content: seoData.collectionPage.description,
    },
     {property: 'og:image', content: seoData.collectionPage.image},
        {property: 'og:image:width', content: '1200'},
        {property: 'og:image:height', content: '630'},
        {property: 'og:image:alt', content: 'Yeehaa Box – Pro Boxing & Gym Gear'},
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
async function loadCriticalData({context, request}: LoaderFunctionArgs) {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 8,
  });

  const [{collections}] = await Promise.all([
    context.storefront.query(COLLECTIONS_QUERY, {
      variables: paginationVariables,
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  return {collections};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: LoaderFunctionArgs) {
  return {};
}

export default function Collections() {
  const {collections} = useLoaderData<typeof loader>();

  return (
    <>
      <HeroSection heading="Our Shop" backgroundImage="/Images/Shop_Hero.jpg" />
      <div className="py-12 px-4 md:px-16">
        <div className="collections">
          <PaginatedResourceSection
            connection={collections}
            resourcesClassName="collections-gri grid xl:grid-cols-4 gap-4"
          >
            {({node: collection, index}) => (
              <CollectionItem
                key={collection.id}
                collection={collection}
                index={index}
              />
            )}
          </PaginatedResourceSection>
        </div>
      </div>
    </>
  );
}

function CollectionItem({
  collection,
  index,
}: {
  collection: CollectionFragment;
  index: number;
}) {
  return (
    <Link
      className="collection-item mb-6"
      key={collection.id}
      to={`/collections/${collection.handle}`}
      prefetch="intent"
    >
      <div className="border border-[#DEDEDE] p-4 h-[400px] flex items-center justify-center overflow-hidden">
        {collection?.image && (
          <Image
            alt={collection.image.altText || collection.title}
            data={collection.image}
            className="object-contain w-full h-full max-w-full max-h-[360px]"
            loading={index < 3 ? 'eager' : undefined}
          />
        )}
      </div>
      <h4 className="md:text-xl text-lg font-semibold text-[#171414] mb-1 uppercase mt-3 text-center">
        {collection.title}
      </h4>
    </Link>
  );
}

const COLLECTIONS_QUERY = `#graphql
  fragment Collection on Collection {
    id
    title
    handle
    image {
      id
      url
      altText
      width
      height
    }
  }
  query StoreCollections(
    $country: CountryCode
    $endCursor: String
    $first: Int
    $language: LanguageCode
    $last: Int
    $startCursor: String
  ) @inContext(country: $country, language: $language) {
    collections(
      first: $first,
      last: $last,
      before: $startCursor,
      after: $endCursor
    ) {
      nodes {
        ...Collection
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
` as const;
