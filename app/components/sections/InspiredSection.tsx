import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {INSPIRED_SECTION} from 'utils/data/inspiredSection';

const InspiredSection = () => {
  return (
    <section className="pt-12 px-4 md:px-16 flex flex-col-reverse md:flex-row-reverse justify-between items-center md:gap-16 gap-8">
      <div className="md:w-1/2 w-full flex flex-col justify-between">
        <div>
          <h3 className="md:text-5xl text-3xl">{INSPIRED_SECTION.title}</h3>
          <p className="!my-10 text-sm md:text-lg">
            {INSPIRED_SECTION.description}
          </p>
          <div className="flex flex-col gap-4 mb-10">
            {INSPIRED_SECTION.numberData.map((item, index) => (
              <ul key={index}>
                <li className="flex items-start gap-2">
                  <span className="">✔</span>
                  <span>{item}</span>
                </li>
              </ul>
            ))}
          </div>
          <Link to="/collections">
            <button className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors">
             Start Shopping Today
            </button>
          </Link>
        </div>
      </div>
      <div className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative">
        <div className="mb-4">
          <Image
            src={INSPIRED_SECTION.rightImage}
            alt=""
            width={500}
            height={420}
            className="h-full w-full object-cover !rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default InspiredSection;
