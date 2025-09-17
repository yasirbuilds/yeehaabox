import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {FURNISY_SECTION} from 'utils/data/furnisySection';

const FurnisySection = () => {
  return (
    <section className="py-12 px-4 md:px-16 flex flex-col md:flex-row-reverse justify-between items-center md:gap-16 gap-8">
      <div className="md:w-1/2 w-full flex flex-col justify-between">
        <div>
          <h3 className="md:text-[42px] text-4xl text-[#171414]">{FURNISY_SECTION.title}</h3>
          <p className="text-[#7F7979] !my-10 text-sm md:text-base">
            {FURNISY_SECTION.description}
          </p>
          <Link to={`/collections/furnisy`}>
            <button className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors">
              Discover Furnisy Today
            </button>
          </Link>
          {/* <p className="text-[#7F7979] !mb-10 text-sm md:text-base">
            {FURNISY_SECTION.descTwo}
          </p>
          <div className="flex flex-col md:flex-row gap-12">
            {FURNISY_SECTION.numberData.map((item, index) => (
              <div key={index}>
                <h2 className="text-3xl font-bold">{item.number}</h2>
                <p>{item.text}</p>
              </div>
            ))}
          </div> */}
        </div>
      </div>
      <div className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative">
        <div className="mb-4">
          <Image
            src={FURNISY_SECTION.rightImage}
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

export default FurnisySection;
