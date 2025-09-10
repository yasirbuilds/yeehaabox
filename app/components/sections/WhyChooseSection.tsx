import { Shield, Award, Users, Truck, Clock, RotateCcw } from 'lucide-react';

const WhyChooseSection = () => {
  return (
    <section className="py-16 px-4 md:px-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#171414] uppercase mb-6">
            Why Choose YeehaaBox?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Authorised Retailer */}
          <div className="bg-white rounded-2xl md:p-8 p-4 shadow-lg border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="bg-[#F5A759] rounded-full p-3 mr-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#171414] uppercase">
                Authorised Morgan Sports Retailer
              </h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full p-1 mr-3">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <span className="text-[#171414]">Full manufacturer warranty on every product</span>
              </div>
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full p-1 mr-3">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <span className="text-[#171414]">Guaranteed authentic products (no knock-offs)</span>
              </div>
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full p-1 mr-3">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <span className="text-[#171414]">Local Australian support when you need it</span>
              </div>
              <div className="flex items-center">
                <div className="bg-green-500 rounded-full p-1 mr-3">
                  <Truck className="w-4 h-4 text-white" />
                </div>
                <span className="text-[#171414]">Fast shipping from Australian warehouses</span>
              </div>
            </div>
          </div>

          {/* Fair Dinkum Service */}
          <div className="bg-white rounded-2xl md:p-8 p-4 shadow-lg border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="bg-[#F5A759] rounded-full p-3 mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#171414] uppercase">
                Fair Dinkum Service
              </h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-blue-500 rounded-full p-1 mr-3">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <span className="text-[#171414]">Australian-based customer support team</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500 rounded-full p-1 mr-3">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <span className="text-[#171414]">30-day trial with easy returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
