import React from 'react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';

interface HeroSectionProps {
  heading?: string;
  backgroundImage?: string;
  imageData?: any;
  height?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  heading = '',
  backgroundImage = '',
  imageData,
  height = 'md:h-[80vh] h-[350px]',
}) => {
  if (imageData) {
    return (
      <motion.div 
        className="relative md:h-[60vh] h-[350px] -z-10"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Image
            data={imageData}
            sizes="100vw"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 flex justify-center items-center md:items-end md:pb-20">
          <motion.h1 
            className="text-white md:text-7xl text-5xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            {heading}
          </motion.h1>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`hero-section bg-cover bg-center bg-no-repeat ${height} relative flex justify-center items-center md:items-end md:pb-20 -z-10 px-4 mx-4 md:mx-12 rounded-2xl mt-4`}
      style={{
        backgroundImage: `url('${backgroundImage}')`,
      }}
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <motion.div 
        className='absolute inset-0 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/60 z-0 rounded-2xl'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <motion.h1 
        className="text-white md:text-7xl text-3xl text-center z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      >
        {heading}
      </motion.h1>
    </motion.div>
  );
};

export default HeroSection;
