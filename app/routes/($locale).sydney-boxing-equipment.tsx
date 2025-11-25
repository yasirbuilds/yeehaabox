import {type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import HeroSection from '~/components/sections/HeroSection';
import FeaturedProductSection from '~/components/sections/FeaturedProductSection';
import TestimonialsSection from '~/components/sections/TestimonialSection';
import {FEATURED_PRODUCTS_QUERY} from '~/lib/queries';
import {Image} from '@shopify/hydrogen';
import {getGoogleVerification} from '~/lib/seoData';

export const links = () => {
  return [
    {
      rel: 'canonical',
      href: 'https://www.yeehaabox.com/sydney-boxing-equipment',
    },
  ];
};

export const meta: MetaFunction = () => {
  return [
    {title: 'Boxing Equipment Sydney | Yeehaa Box Australia - Premium Gear Delivered Fast'},
    getGoogleVerification(),
    {
      name: 'description',
      content: 'Shop premium boxing equipment in Sydney with Yeehaa Box. Australian owned store offering professional boxing gloves, gym gear, and fitness accessories. Fast Sydney delivery available.',
    },
    {
      name: 'keywords',
      content: 'boxing equipment sydney, gym gear sydney, boxing gloves sydney, fitness equipment sydney, australian boxing store, yeehaa box sydney, boxing gear nsw',
    },
    {property: 'og:title', content: 'Boxing Equipment Sydney | Yeehaa Box Australia'},
    {property: 'og:description', content: 'Premium boxing equipment delivered fast to Sydney. Australian owned and operated sports equipment store with professional-grade boxing gloves and gym gear.'},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: 'https://www.yeehaabox.com/sydney-boxing-equipment'},
    {property: 'og:image', content: 'https://yeehaabox.com/Images/Home_Boxing.jpg'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: 'Boxing Equipment Sydney | Yeehaa Box Australia'},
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
      
      {/* Hero Content Section */}
      <section className="py-20 px-4 md:px-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Premium Boxing Equipment in <span className="text-[#F5A759]">Sydney</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Based in Sydney CBD, Yeehaa Box is your local source for professional-grade boxing equipment. 
              We serve Sydney and surrounding areas with fast delivery and expert advice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="/collections" 
                className="bg-[#F5A759] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#e55a00] transition-colors"
              >
                Shop Now
              </a>
              <a 
                href="/contact" 
                className="border-2 border-[#F5A759] text-[#F5A759] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#F5A759] hover:text-white transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Yeehaa Box Section */}
      <section className="py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Why Sydney Chooses <span className="text-[#F5A759]">Yeehaa Box</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We're not just another online store - we're Sydney locals who understand what fighters and fitness enthusiasts need.
                </p>
              </div>
              
              <div className="space-y-8">
                {/* <div className="flex items-start space-x-6">
                  <div className="bg-[#F5A759] p-4 rounded-xl flex-shrink-0">
                    <Image
                      src="/Images/Support_.svg"
                      alt="Sydney CBD Location"
                      width={32}
                      height={32}
                      className="w-8 h-8 text-white"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-gray-900 mb-3">Sydney CBD Location</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Located at 338 Pitt Street, right in the heart of Sydney. Visit our showroom to see and try equipment before you buy.
                    </p>
                  </div>
                </div> */}
                
                <div className="flex items-start space-x-6">
                  <div className="bg-[#F5A759] p-4 rounded-xl flex-shrink-0">
                    <Image
                      src="/Images/Delivery.svg"
                      alt="Fast Sydney Delivery"
                      width={32}
                      height={32}
                      className="w-8 h-8 text-white"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-gray-900 mb-3">Lightning Fast Delivery</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Same-day and next-day delivery options available across Sydney metro. Get your gear when you need it most.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="bg-[#F5A759] p-4 rounded-xl flex-shrink-0">
                    <Image
                      src="/Images/Flag.png"
                      alt="Australian Owned"
                      width={32}
                      height={32}
                      className="w-8 h-8"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-gray-900 mb-3">100% Australian Owned</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Proudly Australian owned and operated since 2020. Supporting local businesses and Australian jobs.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="bg-[#F5A759] p-4 rounded-xl flex-shrink-0">
                    <Image
                      src="/Images/Support.svg"
                      alt="Expert Knowledge"
                      width={32}
                      height={32}
                      className="w-8 h-8 text-white"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-gray-900 mb-3">Expert Knowledge</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Professional advice from Sydney's boxing equipment specialists. We know boxing because we live boxing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-10 rounded-2xl shadow-lg">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Sydney Service Areas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-lg text-[#F5A759] mb-4">Inner Sydney</h4>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Sydney CBD
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Surry Hills
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Paddington
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Darlinghurst
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Chippendale
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-lg text-[#F5A759] mb-4">Greater Sydney</h4>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      North Shore
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Eastern Suburbs
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Inner West
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      Western Sydney
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></span>
                      South Sydney
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-10 p-6 bg-[#F5A759] text-white rounded-xl text-center">
                <div className="flex items-center justify-center mb-3">
                  <Image
                    src="/Images/Gift.svg"
                    alt="Free Delivery"
                    width={24}
                    height={24}
                    className="w-6 h-6 mr-3"
                  />
                  <p className="font-bold text-lg">Free Delivery on Orders Over $99</p>
                </div>
                <p className="text-sm opacity-90">Within Sydney Metro Area • Same Day Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products in Sydney */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Popular Boxing Equipment in <span className="text-[#F5A759]">Sydney</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Top choices among Sydney's boxing enthusiasts and professional fighters. 
              See what the pros are using in gyms across the city.
            </p>
          </div>
          <FeaturedProductSection data={data?.featuredProducts} />
          
          <div className="text-center mt-12">
            <a 
              href="/collections" 
              className="inline-flex items-center bg-[#F5A759] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#e55a00] transition-colors"
            >
              View All Products
              <Image
                src="/Images/Arrow_Right.svg"
                alt="Arrow"
                width={20}
                height={20}
                className="ml-3 w-5 h-5"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Sydney Boxing Gyms Partnership */}
      <section className="py-24 px-4 md:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Trusted by Sydney's <span className="text-[#F5A759]">Boxing Community</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Yeehaa Box partners with leading boxing gyms across Sydney to provide premium equipment 
              for both amateur and professional fighters. Join the community that trusts our gear.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-10 mb-20">
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-[#F5A759] to-[#e55a00] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Image
                  src="/Images/Support_.svg"
                  alt="Professional Gyms"
                  width={40}
                  height={40}
                  className="w-10 h-10 text-white"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Professional Gyms</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Supplying premium equipment to Sydney's top professional boxing facilities. 
                From championship training camps to local boxing clubs.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-[#F5A759] to-[#e55a00] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Image
                  src="/Images/Support.svg"
                  alt="Fitness Centers"
                  width={40}
                  height={40}
                  className="w-10 h-10 text-white"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Fitness Centers</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Trusted by Sydney's premier fitness centers for reliable, high-quality boxing gear. 
                Equipment that stands up to daily use and abuse.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-[#F5A759] to-[#e55a00] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Image
                  src="/Images/User.svg"
                  alt="Personal Trainers"
                  width={40}
                  height={40}
                  className="w-10 h-10 text-white"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Personal Trainers</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                The preferred choice among Sydney's boxing and fitness trainers. 
                Equipment they trust for their clients' success and safety.
              </p>
            </div>
          </div>

          {/* Visit Showroom CTA */}
          <div className="bg-gradient-to-r from-[#F5A759] to-[#e55a00] text-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-12 lg:p-16">
                <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  Visit Our Sydney Showroom
                </h3>
                <p className="text-xl mb-8 opacity-90 leading-relaxed">
                  See and try our equipment in person at our Sydney CBD location. 
                  Get expert advice from our team of boxing enthusiasts.
                </p>
                
                <div className="grid md:grid-cols-1 gap-8 mb-8">
                  {/* <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Image
                        src="/Images/Support_.svg"
                        alt="Location"
                        width={24}
                        height={24}
                        className="w-6 h-6 mt-1"
                      />
                      <div>
                        <h4 className="font-bold text-lg mb-1">Our Address</h4>
                        <p className="opacity-90 leading-relaxed">
                          Suite 1101, Level 11<br />
                          338 Pitt Street<br />
                          Sydney NSW 2000
                        </p>
                      </div>
                    </div>
                  </div> */}
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Image
                        src="/Images/Phone.svg"
                        alt="Contact"
                        width={24}
                        height={24}
                        className="w-6 h-6 mt-1"
                      />
                      <div>
                        <h4 className="font-bold text-lg mb-1">Get In Touch</h4>
                        <p className="opacity-90 leading-relaxed">
                          Phone: +61 1300 932 344<br />
                          Email: hello@yeehaabox.com<br />
                          Support: 24/7 Online
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <a 
                  href="/contact" 
                  className="inline-flex items-center bg-white text-[#F5A759] px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
                >
                  Contact Us Today
                  <Image
                    src="/Images/Arrow_Right.svg"
                    alt="Arrow"
                    width={20}
                    height={20}
                    className="ml-3 w-5 h-5"
                  />
                </a>
              </div>
              
              <div className="bg-black bg-opacity-20 p-12 lg:p-16 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Image
                      src="/Images/Support.svg"
                      alt="Yeehaa Box Sydney"
                      width={64}
                      height={64}
                      className="w-16 h-16"
                    />
                  </div>
                  <h4 className="text-2xl font-bold mb-3">Expert Advice</h4>
                  <p className="opacity-90">
                    Our Sydney team knows boxing inside and out
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              What Sydney Customers Say
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real reviews from real customers across Sydney who trust YeehaaBox for their boxing equipment needs.
            </p>
          </div>
          <TestimonialsSection />
        </div>
      </section>
    </div>
  );
}