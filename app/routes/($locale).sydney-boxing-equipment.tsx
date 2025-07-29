import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import HeroSection from '~/components/sections/HeroSection';
import FeaturedProductSection from '~/components/sections/FeaturedProductSection';
import TestimonialsSection from '~/components/sections/TestimonialSection';
import {FEATURED_PRODUCTS_QUERY} from '~/lib/queries';
import {Image} from '@shopify/hydrogen';

export const meta: MetaFunction = () => {
  return [
    {title: 'Boxing Equipment Sydney | YeehaaBox Australia - Premium Gear Delivered Fast'},
    {
      name: 'description',
      content: 'Shop premium boxing equipment in Sydney with YeehaaBox. Australian owned store offering professional boxing gloves, gym gear, and fitness accessories. Fast Sydney delivery available.',
    },
    {
      name: 'keywords',
      content: 'boxing equipment sydney, gym gear sydney, boxing gloves sydney, fitness equipment sydney, australian boxing store, yeehaa box sydney, boxing gear nsw',
    },
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/sydney-boxing-equipment',
    },
    {property: 'og:title', content: 'Boxing Equipment Sydney | YeehaaBox Australia'},
    {property: 'og:description', content: 'Premium boxing equipment delivered fast to Sydney. Australian owned and operated sports equipment store with professional-grade boxing gloves and gym gear.'},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: 'https://www.yeehaabox.com/sydney-boxing-equipment'},
    {property: 'og:image', content: 'https://yeehaabox.com/Images/Home_Boxing.jpg'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: 'Boxing Equipment Sydney | YeehaaBox Australia'},
    {name: 'twitter:description', content: 'Premium boxing equipment delivered fast to Sydney. Australian owned and operated sports equipment store.'},
  ];
};

export async function loader(args: LoaderFunctionArgs) {
  const criticalData = await loadCriticalData(args);
  return {...criticalData};
}

async function loadCriticalData({context}: LoaderFunctionArgs) {
  const [{products: featuredProducts}] = await Promise.all([
    context.storefront.query(FEATURED_PRODUCTS_QUERY),
  ]);

  return {
    featuredProducts: featuredProducts.edges,
  };
}

export default function SydneyBoxingEquipment() {
  const data = useLoaderData<typeof loader>();
  
  return (
    <div>
      <HeroSection
        heading="Boxing Equipment Sydney"
        backgroundImage="/Images/Home_Boxing.jpg"
      />
      
      {/* Sydney-specific content */}
      <section className="py-16 px-4 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Premium Boxing Equipment in Sydney
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Based in Sydney CBD, YeehaaBox is your local source for professional-grade boxing equipment. 
              We serve Sydney and surrounding areas with fast delivery and expert advice.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Sydney Chooses YeehaaBox</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#FD6E0E] p-2 rounded-lg">
                    <span className="text-white font-bold">🏢</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Sydney CBD Location</h3>
                    <p className="text-gray-600">Located at 338 Pitt Street, right in the heart of Sydney</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#FD6E0E] p-2 rounded-lg">
                    <span className="text-white font-bold">🚚</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Fast Sydney Delivery</h3>
                    <p className="text-gray-600">Same-day and next-day delivery options available across Sydney metro</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#FD6E0E] p-2 rounded-lg">
                    <span className="text-white font-bold">🇦🇺</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Australian Owned</h3>
                    <p className="text-gray-600">Proudly Australian owned and operated since 2020</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#FD6E0E] p-2 rounded-lg">
                    <span className="text-white font-bold">💪</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Expert Knowledge</h3>
                    <p className="text-gray-600">Professional advice from Sydney's boxing equipment specialists</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-100 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Sydney Service Areas</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Inner Sydney</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Sydney CBD</li>
                    <li>• Surry Hills</li>
                    <li>• Paddington</li>
                    <li>• Darlinghurst</li>
                    <li>• Chippendale</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Greater Sydney</h4>
                  <ul className="space-y-1 text-gray-600">
                    <li>• North Shore</li>
                    <li>• Eastern Suburbs</li>
                    <li>• Inner West</li>
                    <li>• Western Sydney</li>
                    <li>• South Sydney</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-[#FD6E0E] text-white rounded-lg text-center">
                <p className="font-semibold">Free Delivery on Orders Over $99</p>
                <p className="text-sm opacity-90">Within Sydney Metro Area</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products in Sydney */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 md:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Boxing Equipment in Sydney
            </h2>
            <p className="text-xl text-gray-600">
              Top choices among Sydney's boxing enthusiasts and professional fighters
            </p>
          </div>
          <FeaturedProductSection data={data?.featuredProducts} />
        </div>
      </section>

      {/* Sydney Boxing Gyms Partnership */}
      <section className="py-16 px-4 md:px-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Trusted by Sydney Boxing Gyms
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            YeehaaBox partners with leading boxing gyms across Sydney to provide premium equipment 
            for both amateur and professional fighters.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-[#FD6E0E] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🥊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Professional Gyms</h3>
              <p className="text-gray-600">Supplying equipment to Sydney's top professional boxing facilities</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-[#FD6E0E] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🏋️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Fitness Centers</h3>
              <p className="text-gray-600">Trusted by Sydney fitness centers for quality boxing gear</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-[#FD6E0E] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Personal Trainers</h3>
              <p className="text-gray-600">Preferred choice among Sydney's boxing and fitness trainers</p>
            </div>
          </div>

          <div className="bg-[#FD6E0E] text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Visit Our Sydney Showroom</h3>
            <p className="text-lg mb-6">
              See and try our equipment in person at our Sydney CBD location
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="font-semibold mb-2">📍 Address</h4>
                <p className="opacity-90">
                  Suite 1101, Level 11<br />
                  338 Pitt Street<br />
                  Sydney NSW 2000
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">📞 Contact</h4>
                <p className="opacity-90">
                  Phone: +61 1300 932 344<br />
                  Email: hello@yeehaabox.com<br />
                  Open: 24/7 Online Support
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </div>
  );
}