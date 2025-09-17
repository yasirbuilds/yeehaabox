import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';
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
    <motion.section 
      className="py-12 px-4 md:px-16 flex flex-col md:flex-row items-center justify-between md:gap-16 gap-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="md:w-1/2 w-full flex flex-col justify-between"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div>
          <motion.h3 
            className="md:text-[42px] text-4xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {ABOUT_SECTION.title}
          </motion.h3>
          {/* <h2 className="md:text-[42px] text-4xl uppercase text-[#F5A759] oswald-bold font-bold">
            {ABOUT_SECTION.heading}
          </h2> */}
          <motion.p 
            className="text-[#7F7979] !mt-6 !mb-6 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {ABOUT_SECTION.description}
          </motion.p>
          <motion.p 
            className="text-[#7F7979] !mb-6 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {ABOUT_SECTION.descTwo}
          </motion.p>
          <motion.p 
            className="text-[#7F7979] !mb-6 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {ABOUT_SECTION.descThree}
          </motion.p>
          <motion.p 
            className="text-[#7F7979] !mb-8 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            {ABOUT_SECTION.descFour}
          </motion.p>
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
      </motion.div>
      <motion.div 
        className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="mb-4">
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Image
              src={rightImage}
              alt=""
              width={500}
              height={440}
              className="h-full w-full object-cover !rounded-xl"
            />
          </motion.div>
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
      </motion.div>
    </motion.section>
  );
};

export default AboutSection;
