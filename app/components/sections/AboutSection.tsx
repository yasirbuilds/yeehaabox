import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {ABOUT_SECTION} from 'utils/data/aboutSection';
import {PRODUCT_INFORMATION_SECTION} from 'utils/data/productInformationSection';

interface AboutSectionProps {
  leftImage?: string;
  rightImage?: string;
  showButton?: boolean;
  showInformation?: boolean;
}

const AboutSection = ({
  leftImage = ABOUT_SECTION.lefttImage,
  rightImage = ABOUT_SECTION.rightImage,
  showButton = true,
  showInformation = true,
}: AboutSectionProps) => {
  return (
    <section className="py-12 px-4 md:px-16 flex flex-col md:flex-row items-center justify-between md:gap-16 gap-8">
      <div className="md:w-1/2 w-full flex flex-col justify-between">
        <div>
          <h3 className="md:text-[42px] text-4xl">
            {ABOUT_SECTION.title}
          </h3>
          {/* <h2 className="md:text-[42px] text-4xl uppercase text-[#F5A759] oswald-bold font-bold">
            {ABOUT_SECTION.heading}
          </h2> */}
          <p className="text-[#7F7979] !mt-6 !mb-6 text-sm md:text-base">
            {ABOUT_SECTION.description}
          </p>
          <p className="text-[#7F7979] !mb-6 text-sm md:text-base">
            {ABOUT_SECTION.descTwo}
          </p>
          <p className="text-[#7F7979] !mb-6 text-sm md:text-base">
            {ABOUT_SECTION.descThree}
          </p>
          <p className="text-[#7F7979] !mb-8 text-sm md:text-base">
            {ABOUT_SECTION.descFour}
          </p>
          {/* {showButton && (
            <Link to="/about">
              <button className="bg-[#F5A759] px-6 py-3 cursor-pointer rounded-full font-semibold text-black/80">
                {ABOUT_SECTION.buttonText}
              </button>
            </Link>
          )} */}
        </div>
        {/* {showInformation && (
          <div className="md:flex justify-center hidden">
            <div className="md:w-[75%] w-full">
              <div className="flex justify-between items-center mb-6">
                {PRODUCT_INFORMATION_SECTION.rightSide.information.map(
                  (item, index) => (
                    <div
                      key={index}
                      className="flex flex-col justify-center items-center gap-2"
                    >
                      <img src={item.image} alt="" className="w-20 h-20" />
                      <h3 className="uppercase md:text-xl text-center">
                        {item.label}
                      </h3>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        )} */}
      </div>
      <div className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative">
        <div className="mb-4">
          <Image
            src={rightImage}
            alt=""
            width={500}
            height={440}
            className="h-full w-full object-cover !rounded-xl"
          />
        </div>

        {/* {showInformation && (
          <div className="w-full md:hidden">
            <div className="flex justify-between items-center mb-6">
              {PRODUCT_INFORMATION_SECTION.rightSide.information.map(
                (item, index) => (
                  <div
                    key={index}
                    className="flex flex-col justify-center items-center gap-2"
                  >
                    <img src={item.image} alt="" className="w-14 h-14" />
                    <h3 className="uppercase md:text-xl text-center">
                      {item.label}
                    </h3>
                  </div>
                ),
              )}
            </div>
          </div>
        )} */}
      </div>
    </section>
  );
};

export default AboutSection;
