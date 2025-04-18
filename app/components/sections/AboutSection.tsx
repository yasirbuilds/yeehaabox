import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {ABOUT_SECTION} from 'utils/data/aboutSection';

interface AboutSectionProps {
  leftImage?: string;
  rightImage?: string;
  showButton?: boolean;
}

const AboutSection = ({
  leftImage = ABOUT_SECTION.lefttImage,
  rightImage = ABOUT_SECTION.rightImage,
  showButton = true,
}: AboutSectionProps) => {
  return (
    <section className="py-12 px-4 md:px-16 flex flex-col md:flex-row justify-between md:gap-16 gap-8">
      <div className="md:w-1/2 w-full flex flex-col justify-between">
        <div>
          <h3 className="md:text-3xl text-2xl uppercase">
            {ABOUT_SECTION.title}
          </h3>
          <h2 className="md:text-[42px] text-4xl uppercase text-[#FD6E0E] oswald-bold font-bold">
            {ABOUT_SECTION.heading}
          </h2>
          <p className="text-[#7F7979] !mt-5 !mb-8 text-sm md:text-base">
            {ABOUT_SECTION.description}
          </p>
          {showButton && (
            <Link to="/about">
              <button className="uppercase bg-[#FD6E0E] text-white md:py-3 py-2 text-sm md:text-base md:w-[180px] w-[160px] cursor-pointer">
                {ABOUT_SECTION.buttonText}
              </button>
            </Link>
          )}
        </div>
        <div className="md:flex justify-end hidden">
          <div className="w-[300px] h-[330px]">
            <Image
              src={leftImage}
              alt=""
              width={380}
              height={420}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
      <div className="md:w-1/2 w-full md:h-screen h-[250px] flex gap-3">
        <div className="flex h-full items-end md:hidden">
          <div className="w-[115px] h-[130px]">
            <Image
              src={leftImage}
              alt=""
              width={380}
              height={420}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div>
          <Image
            src={rightImage}
            alt=""
            width={500}
            height={500}
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
