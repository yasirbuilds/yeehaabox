import React from 'react';
import {Image} from '@shopify/hydrogen';

interface HeroSectionProps {
  heading?: string;
  backgroundImage?: string;
  imageData?: any;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  heading = '',
  backgroundImage = '',
  imageData,
}) => {
  if (imageData) {
    return (
      <div className="relative md:h-[60vh] h-[350px] -z-10">
        <Image
          data={imageData}
          sizes="100vw"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 flex justify-center items-center md:items-end md:pb-20">
          <h1 className="text-white md:text-7xl text-5xl">{heading}</h1>
        </div>
      </div>
    );
  }

  return (
    <div
      className="hero-section bg-cover bg-center bg-no-repeat md:h-[80vh] h-[350px] relative flex justify-center items-center md:items-end md:pb-20 -z-10 px-4 mx-4 md:mx-12 rounded-2xl mt-4"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
      }}
    >
      <div className='absolute inset-0 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/60 z-0 rounded-2xl'></div>
      <h1 className="text-white md:text-7xl text-4xl text-center z-10">{heading}</h1>
    </div>
  );
};

export default HeroSection;
