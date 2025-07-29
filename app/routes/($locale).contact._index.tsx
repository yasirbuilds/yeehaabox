import HeroSection from '~/components/sections/HeroSection';
import ContactFormSection from '~/components/sections/ContactFormSection';
import BusinessInfoSection from '~/components/sections/BusinessInfoSection';
import RecentBlogSection from '~/components/sections/RecentBlogSection';
import {LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {BLOGS_QUERY} from '~/lib/queries';
import {MetaFunction, useLoaderData} from '@remix-run/react';
import {seoData} from '~/lib/seoData';
import TrainingTipSection from '~/components/sections/TrainingTipSection';
import WhyMorganSection from '~/components/sections/WhyMorganSection';

export const meta: MetaFunction = () => {
  return [
    {title: seoData.contact.title},
    {
      property: 'og:title',
      content: seoData.contact.title,
    },
    {
      name: 'description',
      content: seoData.contact.description,
    },
    {property: 'og:image', content: seoData.contact.image},
    {property: 'og:image:width', content: '1200'},
    {property: 'og:image:height', content: '630'},
    {
      property: 'og:image:alt',
      content: 'Contact YeehaaBox – Gym & Boxing Equipment Support',
    },
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/contact',
    },
    {
      name: 'keywords',
      content: 'contact yeehaa box, boxing equipment support, gym gear help, australian boxing store contact, sydney boxing equipment',
    },
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: 'https://www.yeehaabox.com/contact'},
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

export default function Contact() {
  const data = useLoaderData<typeof loader>();
  return (
    <div>
      <HeroSection
        heading="Contact us"
        backgroundImage="/Images/Contact_Hero_.jpg"
      />
      <ContactFormSection />
      <BusinessInfoSection />
      <TrainingTipSection />
      <WhyMorganSection />
      <div className="mb-12">
        <RecentBlogSection data={data?.blogs} />
      </div>
    </div>
  );
}
