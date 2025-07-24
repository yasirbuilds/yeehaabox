import { Award } from 'lucide-react';

const AustralianOwnershipSectionV3 = () => {
  return (
    <section className="py-8 px-4 md:px-16 bg-[#171414]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center bg-[#FD6E0E] text-white px-6 py-3 rounded-full mb-4">
          <Award className="w-5 h-5 mr-2" />
          <span className="font-bold uppercase">Australian Owned & Operated</span>
        </div>
        <h3 className="text-white text-lg mb-2">ABN: 77 686 418 066</h3>
        <p className="text-gray-300">
          Supporting local communities and Australian athletes since day one
        </p>
      </div>
    </section>
  );
};

export default AustralianOwnershipSectionV3;
