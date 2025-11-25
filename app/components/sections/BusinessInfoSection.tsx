import {Image} from '@shopify/hydrogen';

const BusinessInfoSection = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#F5A759] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#F5A759] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-8xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 !mb-3 leading-tight">
            Visit Our <span className="text-[#F5A759]">Store</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl !mx-auto leading-relaxed">
            Located in the heart of Sydney CBD, we're here to help you with all
            your boxing and fitness equipment needs.
          </p>
        </div>

        {/* Contact Information Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-br from-[#F5A759] to-orange-500 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/Images/Support_.svg"
                  alt="Location"
                  width={28}
                  height={28}
                  className="w-7 h-7 text-white filter brightness-0 invert"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#F5A759] transition-colors">
                  Our Location
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Suite 1101, Level 11
                  <br />
                  338 Pitt Street
                  <br />
                  Sydney NSW 2000,
                  {''} {''}
                  Australia
                </p>
              </div>
            </div>
          </div> */}

          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-br from-[#F5A759] to-orange-500 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/Images/Phone.svg"
                  alt="Phone"
                  width={28}
                  height={28}
                  className="w-7 h-7 text-white filter brightness-0 invert"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#F5A759] transition-colors">
                  Call Us
                </h3>
                <a
                  href="tel:+611300932344"
                  className="text-[#F5A759] font-bold text-lg hover:underline block mb-2"
                >
                  +61 1300 932 344
                </a>
                <p className="text-gray-600 text-sm">Available 24/7</p>
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-br from-[#F5A759] to-orange-500 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/Images/Mail_Light.svg"
                  alt="Email"
                  width={28}
                  height={28}
                  className="w-7 h-7 text-white filter brightness-0 invert"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#F5A759] transition-colors">
                  Email Us
                </h3>
                <a
                  href="mailto:hello@yeehaabox.com"
                  className="text-[#F5A759] font-bold hover:underline block mb-2"
                >
                  hello@yeehaabox.com
                </a>
                <p className="text-gray-600 text-sm">
                  We'll respond within 24 hours
                </p>
              </div>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-6 border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-br from-[#F5A759] to-orange-500 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/Images/Info.svg"
                  alt="Business Info"
                  width={28}
                  height={28}
                  className="w-7 h-7 text-white filter brightness-0 invert"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#F5A759] transition-colors">
                  Business Information
                </h3>
                <p className="text-gray-600 text-sm">
                  ABN: 77 686 418 066
                  <br />
                  Australian Owned & Operated
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        {/* <div className="rounded-xl shadow overflow-hidden mb-16 border border-gray-200">
          <div className="h-80 md:h-[550px] w-full relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.5842315089876!2d151.2057270507977!3d-33.87590698065161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae3dc6b87227%3A0x3133f8d75a1ac251!2s338%20Pitt%20St%2C%20Sydney%20NSW%202000%2C%20Australia!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{border: 0}}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Yeehaa Box Location - 338 Pitt Street, Sydney"
              className="rounded-t-3xl"
            />
          </div>
        </div> */}

        {/* Why Choose Section */}
        <div className="bg-gradient-to-r from-[#F5A759] via-orange-400 to-[#F5A759] rounded-xl p-12 text-white text-center relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-4 right-4 w-20 h-20 border-2 border-white rounded-full"></div>
            <div className="absolute top-1/2 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
          </div>

          <div className="relative z-10">
            <h3 className="text-4xl font-bold mb-8">
              Why Shop with Yeehaa Box?
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <h4 className="text-xl font-bold mb-3">Australian Owned</h4>
                <p className="text-white/90 leading-relaxed">
                  All-in-One Solution – Fitness, home, and pet essentials on one
                  trusted platform.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <h4 className="text-xl font-bold mb-3">Premium Quality</h4>
                <p className="text-white/90 leading-relaxed">
                  Premium Quality – Trusted brands carefully curated for
                  durability & style.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <h4 className="text-xl font-bold mb-3">Fast Shipping</h4>
                <p className="text-white/90 leading-relaxed">
                  Fast & Reliable Delivery – Nationwide delivery you can count
                  on.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessInfoSection;
