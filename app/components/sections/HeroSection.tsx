import React from 'react';

interface HeroSectionProps {
  heading?: string;
  backgroundImage?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  heading = '',
  backgroundImage = '',
}) => {
  return (
    <div
      className="hero-section bg-cover bg-center bg-no-repeat md:h-[60vh] h-[350px] relative flex justify-center items-center md:items-end md:pb-20"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
      }}
    >
      <h1 className="text-white md:text-7xl text-5xl uppercase">{heading}</h1>
    </div>
  );
};

export default HeroSection;
