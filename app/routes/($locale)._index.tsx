import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
//
import HomeHeroSection from '~/components/sections/HomeHeroSection';
import BrandSection from '~/components/sections/BrandSection';
import FeaturedCategoriesSection from '~/components/sections/FeaturedCategoriesSection';
import AboutSection from '~/components/sections/AboutSection';
import TextImageSection from '~/components/sections/TextImageSection';
import OurProductsSection from '~/components/sections/OurProductsSection';
import DiscountSection from '~/components/sections/DiscountSection';
import FeaturedProductSection from '~/components/sections/FeaturedProductSection';
import RecentBlogSection from '~/components/sections/RecentBlogSection';
import TestimonialsSection from '~/components/sections/TestimonialSection';
import {
  ALL_COLLECTIONS_QUERY,
  BLOGS_QUERY,
  FEATURED_PRODUCTS_QUERY,
  OUR_PRODUCTS_QUERY,
} from '~/lib/queries';
import {seoData} from '~/lib/seoData';
import TrainingTipSection from '~/components/sections/TrainingTipSection';
import WhyMorganSection from '~/components/sections/WhyMorganSection';

export const meta: MetaFunction = () => {
  return [
    {title: seoData.home.title},
    {
      property: 'og:title',
      content: seoData.home.title,
    },
    {
      name: 'description',
      content: seoData.home.description,
    },
    {
      name: 'keywords',
      content: 'boxing gloves australia, gym equipment sydney, australian boxing store, fitness equipment australia, boxing gear melbourne, professional training equipment, yeehaa box, morgan boxing, australian owned fitness',
    },
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/',
    },
    {property: 'og:image', content: seoData.home.image},
    {property: 'og:image:width', content: '1200'},
    {property: 'og:image:height', content: '630'},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: 'https://www.yeehaabox.com/'},
    {property: 'og:site_name', content: 'YeehaaBox Australia'},
    {property: 'og:locale', content: 'en_AU'},
    {
      property: 'og:image:alt',
      content: 'YeehaaBox Australia – Premium Boxing & Gym Equipment',
    },
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: seoData.home.title},
    {name: 'twitter:description', content: seoData.home.description},
    {name: 'twitter:image', content: seoData.home.image},
    {name: 'geo.region', content: 'AU'},
    {name: 'geo.placename', content: 'Australia'},
    {name: 'geo.position', content: '-33.8688;151.2093'}, // Sydney coordinates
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
async function loadCriticalData({context}: LoaderFunctionArgs) {
  const [
    {collections},
    {collections: allCollections},
    {products: ourProducts},
    {products: featuredProducts},
    {blogs: blogs},
  ] = await Promise.all([
    context.storefront.query(FEATURED_COLLECTION_QUERY),
    context.storefront.query(ALL_COLLECTIONS_QUERY),
    context.storefront.query(OUR_PRODUCTS_QUERY),
    context.storefront.query(FEATURED_PRODUCTS_QUERY),
    context.storefront.query(BLOGS_QUERY),
  ]);

  return {
    featuredCollection: collections.nodes[0],
    //
    allCollections: allCollections?.edges,
    ourProducts: ourProducts.edges,
    featuredProducts: featuredProducts.edges,
    blogs: blogs.edges,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: LoaderFunctionArgs) {
  const recommendedProducts = context.storefront
    .query(RECOMMENDED_PRODUCTS_QUERY)
    .catch((error) => {
      // Log query errors, but don't throw them so the page can still render
      console.error(error);
      return null;
    });

  return {
    recommendedProducts,
  };
}

export default function Homepage() {
  const data = useLoaderData<typeof loader>();
  return (
    <div className="home">
      <HomeHeroSection />
      <BrandSection />
      <FeaturedCategoriesSection data={data?.allCollections} />
      <AboutSection />
      <TextImageSection />
      <OurProductsSection data={data?.ourProducts} />
      <DiscountSection />
      <FeaturedProductSection data={data?.featuredProducts} />

      <TrainingTipSection />
      <WhyMorganSection />

      <RecentBlogSection data={data?.blogs} />
      <TestimonialsSection />
    </div>
  );
}

const FEATURED_COLLECTION_QUERY = `#graphql
  fragment FeaturedCollection on Collection {
    id
    title
    image {
      id
      url
      altText
      width
      height
    }
    handle
  }
  query FeaturedCollection($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collections(first: 1, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...FeaturedCollection
      }
    }
  }
` as const;

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  fragment RecommendedProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 1) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
  }
  query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...RecommendedProduct
      }
    }
  }
` as const;
