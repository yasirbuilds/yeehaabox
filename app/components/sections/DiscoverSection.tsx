import {Image} from '@shopify/hydrogen';
import { DISCOVER_SECTION } from 'utils/data/discoverSection';

const DiscoverSection = () => {
  return (
    <section className="py-12 px-4 md:px-16 flex flex-col md:flex-row justify-between items-center md:gap-16 gap-8">
      <div className="md:w-1/2 w-full flex flex-col justify-between">
        <div>
          <h3 className="md:text-3xl text-2xl">{DISCOVER_SECTION.title}</h3>
          <p className="text-[#7F7979] !mt-10 !mb-8 text-sm md:text-base">
            {DISCOVER_SECTION.description}
          </p>
          <div className="flex flex-col gap-4">
            {DISCOVER_SECTION.numberData.map((item, index) => (
              <ul key={index}>
                <li className='list-disc'>{item}</li>
              </ul>
            ))}
          </div>
        </div>
      </div>
      <div className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative">
        <div className="mb-4">
          <Image
            src={DISCOVER_SECTION.rightImage}
            alt=""
            width={500}
            height={450}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default DiscoverSection;
