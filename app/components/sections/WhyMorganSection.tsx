import {Shield, Trophy, Users, Package, CheckCircle, Star} from 'lucide-react';
import {Link} from '@remix-run/react';

const WhyMorganSection = () => {
  return (
    <section className="py-16 px-4 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#171414] uppercase !mb-4">
            Why Morgan Sports?
          </h2>
          <p className="text-xl text-[#7F7979] !mb-8">
            Trusted by Champions, Delivered by Australia's #1 Authorised
            Retailer
          </p>
        </div>

        {/* Timeline Features */}
        <div className="relative">

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="text-center">
              <div className="bg-[#FD6E0E] rounded-full p-4 w-20 h-20 mx-auto !mb-6 flex items-center justify-center relative z-10">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#171414] !mb-3">
                100% Authentic
              </h3>
              <p className="text-[#7F7979] text-sm">
                Official authorised retailer with full manufacturer warranty and
                authenticity guarantee
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center">
              <div className="bg-[#FD6E0E] rounded-full p-4 w-20 h-20 mx-auto !mb-6 flex items-center justify-center relative z-10">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#171414] !mb-3">
                Pro Quality
              </h3>
              <p className="text-[#7F7979] text-sm">
                Crafting premium equipment since 1972, trusted from Olympic
                camps to local gyms
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center">
              <div className="bg-[#FD6E0E] rounded-full p-4 w-20 h-20 mx-auto !mb-6 flex items-center justify-center relative z-10">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#171414] !mb-3">
                Australian Support
              </h3>
              <p className="text-[#7F7979] text-sm">
                Expert advice from our dedicated team who understand the local
                boxing scene
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-center">
              <div className="bg-[#FD6E0E] rounded-full p-4 w-20 h-20 mx-auto !mb-6 flex items-center justify-center relative z-10">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#171414] !mb-3">
                30-Day Trial
              </h3>
              <p className="text-[#7F7979] text-sm">
                Try before you commit with hassle-free experience and local
                warranty support
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center !mt-16">
          <div className="inline-flex items-center bg-[#171414] text-white md:px-8 px-4 py-4 rounded-2xl !mb-6">
            <Shield className="md:w-6 md:h-6 w-8 h-8 md:mr-3 mr-2" />
            <span className="font-bold">
              Join thousands of Australian boxers who trust Yeehaa Box
            </span>
          </div>
          <br />
          <Link to="/collections">
            <button className="bg-[#FD6E0E] text-white px-10 py-4 rounded-xl font-bold uppercase hover:bg-[#e55d08] transition text-lg">
              Shop Genuine Morgan Sports
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyMorganSection;
