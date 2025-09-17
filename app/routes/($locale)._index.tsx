import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
//
import HomeHeroSection from '~/components/sections/HomeHeroSection';
import FeaturedCategoriesSection from '~/components/sections/FeaturedCategoriesSection';
import RecentBlogSection from '~/components/sections/RecentBlogSection';
import TestimonialsSection from '~/components/sections/TestimonialSection';
import {
  ALL_COLLECTIONS_QUERY,
  BLOGS_QUERY,
  FEATURED_PRODUCTS_QUERY,
  OUR_PRODUCTS_QUERY,
  SPECIFIC_COLLECTIONS_PRODUCTS_QUERY,
} from '~/lib/queries';
import {seoData} from '~/lib/seoData';
import CollectionSection from '~/components/sections/CollectionSection';
import JoinSection from '~/components/sections/JoinSection';
import ContactSection from '~/components/sections/ContactSection';
import CollectionProductSection from '~/components/sections/CollectionProductSection';
import InspiredSection from '~/components/sections/InspiredSection';
import VideoSection from '~/components/sections/VideoSection';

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
      content:
        'boxing gloves australia, gym equipment sydney, australian boxing store, fitness equipment australia, boxing gear melbourne, professional training equipment, yeehaa box, morgan boxing, australian owned fitness',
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
  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context}: LoaderFunctionArgs) {
  const [
    {collections: allCollections},
    {products: ourProducts},
    {products: featuredProducts},
    {blogs: blogs},
    collectionsWithProducts,
  ] = await Promise.all([
    context.storefront.query(ALL_COLLECTIONS_QUERY),
    context.storefront.query(OUR_PRODUCTS_QUERY),
    context.storefront.query(FEATURED_PRODUCTS_QUERY),
    context.storefront.query(BLOGS_QUERY),
    context.storefront.query(SPECIFIC_COLLECTIONS_PRODUCTS_QUERY),
  ]);

  return {
    allCollections: allCollections?.edges,
    ourProducts: ourProducts.edges,
    featuredProducts: featuredProducts.edges,
    blogs: blogs.edges,
    collectionsWithProducts,
  };
}

export default function Homepage() {
  const data = useLoaderData<typeof loader>();
  return (
    <div className="overflow-hidden">
      <HomeHeroSection />
      <FeaturedCategoriesSection data={data?.allCollections} />
      <CollectionProductSection data={data?.collectionsWithProducts} />
      {/* <VideoSection /> */}
      <InspiredSection />
      <JoinSection />
      <ContactSection />
      <CollectionSection />
      <RecentBlogSection data={data?.blogs} />
      <div className='mt-12 md:mt-0'>
      <TestimonialsSection />
      </div>
    </div>
  );
}


