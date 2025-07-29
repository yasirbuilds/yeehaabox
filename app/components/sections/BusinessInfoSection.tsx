import {Image} from '@shopify/hydrogen';

const BusinessInfoSection = () => {
  return (
    <section className="py-16 px-4 md:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Visit Our Store
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Located in the heart of Sydney CBD, we're here to help you with all your boxing and fitness equipment needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-[#FD6E0E] p-3 rounded-lg">
                <Image
                  src="/Images/Support_.svg"
                  alt="Location"
                  width={24}
                  height={24}
                  className="w-6 h-6 text-white"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Location</h3>
                <p className="text-gray-600 leading-relaxed">
                  Suite 1101, Level 11<br />
                  338 Pitt Street<br />
                  Sydney NSW 2000<br />
                  Australia
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#FD6E0E] p-3 rounded-lg">
                <Image
                  src="/Images/Phone.svg"
                  alt="Phone"
                  width={24}
                  height={24}
                  className="w-6 h-6 text-white"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
                <a 
                  href="tel:+611300932344" 
                  className="text-[#FD6E0E] font-semibold text-lg hover:underline"
                >
                  +61 1300 932 344
                </a>
                <p className="text-gray-600 text-sm mt-1">Available 24/7</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#FD6E0E] p-3 rounded-lg">
                <Image
                  src="/Images/Mail_Light.svg"
                  alt="Email"
                  width={24}
                  height={24}
                  className="w-6 h-6 text-white"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h3>
                <a 
                  href="mailto:hello@yeehaabox.com" 
                  className="text-[#FD6E0E] font-semibold hover:underline"
                >
                  hello@yeehaabox.com
                </a>
                <p className="text-gray-600 text-sm mt-1">We'll respond within 24 hours</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#FD6E0E] p-3 rounded-lg">
                <Image
                  src="/Images/Info.svg"
                  alt="Business Info"
                  width={24}
                  height={24}
                  className="w-6 h-6 text-white"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Business Information</h3>
                <p className="text-gray-600">
                  ABN: 77 686 418 066<br />
                  Australian Owned & Operated
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-64 md:h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.5842315089876!2d151.2057270507977!3d-33.87590698065161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae3dc6b87227%3A0x3133f8d75a1ac251!2s338%20Pitt%20St%2C%20Sydney%20NSW%202000%2C%20Australia!5e0!3m2!1sen!2sus!4v1704067200000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Yeehaa Box Location - 338 Pitt Street, Sydney"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Find Us</h3>
              <p className="text-gray-600 text-sm">
                Located in Sydney CBD, easily accessible by public transport. 
                We're just a few minutes walk from Town Hall Station.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 p-8 bg-[#FD6E0E] rounded-lg text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Why Choose Yeehaa Box?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">🇦🇺 Australian Owned</h4>
              <p className="text-sm opacity-90">Proudly Australian owned and operated since 2020</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🚀 Fast Shipping</h4>
              <p className="text-sm opacity-90">Quick delivery across Australia</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">💪 Expert Support</h4>
              <p className="text-sm opacity-90">Professional advice from boxing enthusiasts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessInfoSection;