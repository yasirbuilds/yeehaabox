import {useState, useEffect} from 'react';

export const TopHeader = () => {
  const promotionalTexts = [
    'Upto 15% off',
    'Free Delivery',
    'Exclusive discounts for new customers',
    'Same Day Dispatch',
    'Free Shipping for orders above $75',
    'Upto 15% off',
    'Free Delivery',
    'Exclusive discounts for new customers',
    'Same Day Dispatch',
    'Free Shipping for orders above $75',
  ];

  const [Marquee, setMarquee] = useState<any>(null);

  useEffect(() => {
    import('react-fast-marquee').then((mod) => {
      setMarquee(() => mod.default);
    });
  }, []);

  return Marquee ? (
    <div className="w-full text-white overflow-hidden h-[52px] flex justify-center items-center bg-[#FD6E0E] fixed top-0 z-50">
      <Marquee speed={50} gradient={false}>
        {promotionalTexts.map((text, index) => (
          <span key={index} className="text-sm !font-normal mx-8">
            {text}
          </span>
        ))}
      </Marquee>
    </div>
  ) : (
    <div className="w-full text-white overflow-hidden h-[52px] flex justify-center items-center bg-[#FD6E0E] fixed top-0 z-50">
      <div className="relative overflow-hidden py-4">
        <div>
          {promotionalTexts.map((text, index) => (
            <span key={index} className="text-sm !font-normal mx-8">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
