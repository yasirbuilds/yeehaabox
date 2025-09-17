import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';

const PawBoxSection = () => {
  return (
    <section className="py-12 px-4 md:px-16 flex flex-col md:flex-row justify-between items-center md:gap-16 gap-8">
      <div className="md:w-1/2 w-full flex flex-col justify-between">
        <div>
          <h3 className="md:text-[42px] text-4xl text-[#171414]">Pet Love Simplified</h3>
          <p className="text-[#7F7979] !my-10 text-sm md:text-base">
            PawBox is dedicated to pet parents—bringing quality beds, feeding
            essentials, and accessories that keep tails wagging. Surveys show
            92% pet happiness satisfaction with YeehaaBox’s curated pet range.
          </p>
          <Link to={`/collections/furnisy`}>
            <button className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors">
              Browse PawBox Essentials
            </button>
          </Link>
        </div>
      </div>
      <div className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative">
        <div className="mb-4">
          <Image
            src="/image/pawbox.jpg"
            alt=""
            width={500}
            height={440}
            className="h-full w-full object-cover !rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default PawBoxSection;
