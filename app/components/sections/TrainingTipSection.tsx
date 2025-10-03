import {Link} from '@remix-run/react';
import { Dumbbell, Home, Target, Settings } from 'lucide-react';

const TrainingTipSection = () => {
  return (
    <section className="py-12 px-4 md:px-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-[#F5A759] text-white px-6 py-2 rounded-full !mb-4">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Training Guide
            </span>
          </div>
          <h2 className="md:text-[42px] text-4xl uppercase text-[#171414] !mb-6">
            Master Your Morgan Sports Equipment
          </h2>
          <div className="flex justify-center">
            <p className="text-xl text-[#7F7979] max-w-3xl mx-auto text-center">
              Professional training techniques and maintenance tips to maximize
              your performance and equipment lifespan
            </p>
          </div>
        </div>

        {/* Main Content Cards */}
        <div className="grid lg:grid-cols-2 gap-8 !mb-12">
          {/* Left Column - Training & Setup */}
          <div className="space-y-6">
            {/* Training Essentials Card */}
            <div className="bg-white rounded-3xl p-8 shadow-all border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-[#F5A759] rounded-full p-3 mr-4">
                  <Dumbbell className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#171414] uppercase">
                    Training Essentials
                  </h3>
                  <p className="text-[#7F7979]">Build your foundation</p>
                </div>
              </div>
              <div className="grid gap-4">
                <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></div>
                  <p className="text-[#171414]">
                    Warm up 5-10 minutes before each session
                  </p>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></div>
                  <p className="text-[#171414]">
                    Start with 15-20 minute sessions, gradually increase
                  </p>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></div>
                  <p className="text-[#171414]">
                    Focus on form over power – technique builds strength
                  </p>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3"></div>
                  <p className="text-[#171414]">
                    Train 3-4 times weekly with rest days between intense
                    sessions
                  </p>
                </div>
              </div>
            </div>

            {/* Safe Setup Card */}
            <div className="bg-white rounded-3xl p-8 shadow-all border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-[#F5A759] rounded-full p-3 mr-4">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#171414] uppercase">
                    Safe Setup
                  </h3>
                  <p className="text-[#7F7979]">Create your training space</p>
                </div>
              </div>
              <div className="grid gap-4">
                <div className="flex items-start p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3 mt-2"></div>
                  <p className="text-[#171414]">
                    Ensure 2 metres clearance around all equipment
                  </p>
                </div>
                <div className="flex items-start p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3 mt-2"></div>
                  <p className="text-[#171414]">
                    Secure mounting essential for heavy bags – get professional
                    help if unsure
                  </p>
                </div>
                <div className="flex items-start p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3 mt-2"></div>
                  <p className="text-[#171414]">
                    Use mats for floor protection and joint safety
                  </p>
                </div>
                <div className="flex items-start p-3 bg-gray-50 rounded-xl">
                  <div className="w-2 h-2 bg-[#F5A759] rounded-full mr-3 mt-2"></div>
                  <p className="text-[#171414]">
                    Store gloves in ventilated areas to prevent moisture buildup
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Sessions & Care */}
          <div className="space-y-6">
            {/* Effective Sessions Card */}
            <div className="bg-white rounded-3xl p-8 shadow-all border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-[#F5A759] rounded-full p-3 mr-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#171414] uppercase">
                    Effective Sessions
                  </h3>
                  <p className="text-[#7F7979]">Structured workout plan</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start p-4 bg-gradient-to-r from-[#F5A759] to-[#ff8534] text-white rounded-xl">
                  <span className="bg-white text-[#F5A759] rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 text-sm">
                    1
                  </span>
                  <div>
                    <p className="font-bold">Warm-up (5-10 mins)</p>
                    <p className="text-sm opacity-90">
                      Light movement and stretching
                    </p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-gray-50 rounded-xl">
                  <span className="bg-[#F5A759] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 text-sm">
                    2
                  </span>
                  <div>
                    <p className="font-bold text-[#171414]">
                      Technique work (15-20 mins)
                    </p>
                    <p className="text-sm text-[#7F7979]">Focus on precision</p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-gray-50 rounded-xl">
                  <span className="bg-[#F5A759] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 text-sm">
                    3
                  </span>
                  <div>
                    <p className="font-bold text-[#171414]">
                      Conditioning (10-15 mins)
                    </p>
                    <p className="text-sm text-[#7F7979]">
                      Higher intensity drills
                    </p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-gray-50 rounded-xl">
                  <span className="bg-[#F5A759] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 text-sm">
                    4
                  </span>
                  <div>
                    <p className="font-bold text-[#171414]">
                      Cool-down (5-10 mins)
                    </p>
                    <p className="text-sm text-[#7F7979]">
                      Recovery stretching
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Equipment Care Card */}
            <div className="bg-white rounded-3xl p-8 shadow-all border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="bg-[#F5A759] rounded-full p-3 mr-4">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#171414] uppercase">
                    Equipment Care
                  </h3>
                  <p className="text-[#7F7979]">Maintain your investment</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                  <p className="font-bold text-green-800 mb-1">
                    After each use:
                  </p>
                  <p className="text-green-700 text-sm">
                    Wipe down with dry cloth, air dry gloves
                  </p>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <p className="font-bold text-blue-800 mb-1">Weekly:</p>
                  <p className="text-blue-700 text-sm">
                    Deep clean, check mounting hardware
                  </p>
                </div>
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
                  <p className="font-bold text-purple-800 mb-1">Always:</p>
                  <p className="text-purple-700 text-sm">
                    Inspect for wear before training
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-[#171414] rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold !mb-4 uppercase">
              "Consistency beats intensity"
            </h3>
            <p className="text-xl !mb-2 text-gray-300">
              Focus on proper technique and listen to your body.
            </p>
            <p className="text-lg !mb-8 text-gray-400">
              Need help? Our Australian team provides personalised training
              advice for your goals.
            </p>
            <div className="flex justify-center">
              <Link to="/collections">
                <button className="bg-[#F5A759] text-white px-8 py-4 rounded-xl font-bold uppercase hover:bg-[#e55d08] transition">
                  View Equipment
                </button>
              </Link>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F5A759] rounded-full opacity-10 -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#F5A759] rounded-full opacity-10 translate-y-24 -translate-x-24"></div>
        </div>
      </div>
    </section>
  );
};

export default TrainingTipSection;
