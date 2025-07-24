import HeroSection from '~/components/sections/HeroSection';
import AboutSection from '~/components/sections/AboutSection';
import SideBySideSection from '~/components/sections/SideBySideSection';
import RecentBlogSection from '~/components/sections/RecentBlogSection';
import TestimonialsSection from '~/components/sections/TestimonialSection';
import {BLOGS_QUERY} from '~/lib/queries';
import {LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {MetaFunction, useLoaderData} from '@remix-run/react';
import {seoData} from '~/lib/seoData';
import TrainingTipSection from '~/components/sections/TrainingTipSection';
import WhyMorganSection from '~/components/sections/WhyMorganSection';
import AustralianOwnershipSectionV3 from '~/components/sections/AustralianOwnershipSectionV3';
import FounderStorySectionV3 from '~/components/sections/FounderStorySectionV3';
import WhyChooseSection from '~/components/sections/WhyChooseSection';

export const meta: MetaFunction = () => {
  return [
    {title: seoData.about.title},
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
      content: 'About YeehaaBox – Premium Fight & Fitness Gear',
    },
  ];
};

export async function loader(args: LoaderFunctionArgs) {
  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...criticalData};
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
    <div>
      <AustralianOwnershipSectionV3 />
      <HeroSection heading="" backgroundImage="/Images/Col_Ban.png" />
      <FounderStorySectionV3 />
      <AboutSection
        leftImage="/Images/About_Image_02.webp"
        rightImage="/Images/Ab_1.jpg"
        showButton={false}
        showInformation={false}
      />
      <SideBySideSection />
      <TrainingTipSection />
      <WhyChooseSection />
      <WhyMorganSection />
      <RecentBlogSection data={data?.blogs} />
      <TestimonialsSection />
    </div>
  );
}
