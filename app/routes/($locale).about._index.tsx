import HeroSection from '~/components/sections/HeroSection';
import SideBySideSection from '~/components/sections/SideBySideSection';
import RecentBlogSection from '~/components/sections/RecentBlogSection';
import TestimonialsSection from '~/components/sections/TestimonialSection';
import {BLOGS_QUERY} from '~/lib/queries';
import {LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {MetaFunction, useLoaderData} from '@remix-run/react';
import {seoData, getGoogleVerification} from '~/lib/seoData';
import TrainingTipSection from '~/components/sections/TrainingTipSection';
import FounderStorySectionV3 from '~/components/sections/FounderStorySectionV3';
import WhyChooseSection from '~/components/sections/WhyChooseSection';
import FurnisySection from '~/components/sections/FurnisySection';
import DiscoverSection from '~/components/sections/DiscoverSection';
import AboutSection from '~/components/sections/AboutSection';
import PawBoxSection from '~/components/sections/PawBoxSection';

export const links = () => {
  return [
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/about',
    },
  ];
};

export const meta: MetaFunction = () => {
  return [
    {title: seoData.about.title},
    getGoogleVerification(),
    {
      property: 'og:title',
      content: seoData.about.title,
    },
    {
      name: 'description',
      content: seoData.about.description,
    },
    {property: 'og:image', content: seoData.about.image},
    {property: 'og:image:width', content: '1200'},
    {property: 'og:image:height', content: '630'},
    {
      property: 'og:image:alt',
      content: 'About Yeehaa Box – Premium Fight & Fitness Gear',
    },
  ];
};

export async function loader(args: LoaderFunctionArgs) {
  const {context} = args;
  const {env} = context;

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  // Fetch Google Reviews
  let googleReviews: any[] = [];
  if (env.GOOGLE_PLACES_API_KEY && env.GOOGLE_PLACE_ID) {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${env.GOOGLE_PLACE_ID}&fields=name,rating,reviews&key=${env.GOOGLE_PLACES_API_KEY}`,
      );
      if (response.ok) {
        const data: any = await response.json();
        if (data.result && data.result.reviews) {
          googleReviews = data.result.reviews;
        }
      }
    } catch (error) {
      console.error('Failed to fetch Google reviews:', error);
    }
  }

  return {...criticalData, googleReviews};
}

async function loadCriticalData({context}: LoaderFunctionArgs) {
  const [{blogs: blogs}] = await Promise.all([
    context.storefront.query(BLOGS_QUERY),
  ]);

  return {
    blogs: blogs.edges,
  };
}

export default function About() {
  const data = useLoaderData<typeof loader>();
  return (
    <div className="overflow-hidden">
      <HeroSection heading="About Us" backgroundImage="/image/about__.png" />
      <FounderStorySectionV3 />
      <FurnisySection />
      <SideBySideSection />
      <PawBoxSection />
      {/* <TrainingTipSection /> */}
      {/* <DiscoverSection /> */}
      <WhyChooseSection />
      <RecentBlogSection data={data?.blogs} />
      <div className='mt-8 md:mt-0'></div>
    <TestimonialsSection googleReviews={data?.googleReviews} />
    </div>
  );
}
