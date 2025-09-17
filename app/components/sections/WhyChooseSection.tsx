import {Link} from '@remix-run/react';

const WhyChooseSection = () => {
  return (
    <section className="py-16 px-4 md:px-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#171414] !mb-6">
            Why Shop with YeehaaBox?
          </h2>
        </div>

        <div className="text-center max-w-4xl mx-auto">
          <ul className="space-y-6 !mb-12">
            <li className="flex items-center justify-center gap-3 text-lg text-[#171414]">
              <span className="text-[#F5A759] text-xl">✔</span>
              All-in-One Solution – Fitness, home, and pet essentials on one
              trusted platform.
            </li>
            <li className="flex items-center justify-center gap-3 text-lg text-[#171414]">
              <span className="text-[#F5A759] text-xl">✔</span>
              Premium Quality – Trusted brands carefully curated for durability
              & style.
            </li>
            <li className="flex items-center justify-center gap-3 text-lg text-[#171414]">
              <span className="text-[#F5A759] text-xl">✔</span>
              Fast & Reliable Delivery – Nationwide delivery you can count on.
            </li>
          </ul>
          <Link to="">
            <button className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors">
              Join Thousands of Happy Shoppers
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
