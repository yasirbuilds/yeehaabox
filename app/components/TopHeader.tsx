import {useState, useEffect} from 'react';

export const TopHeader = () => {
  const promotionalTexts = [
    'Upto 15% off',
    'Free Delivery',
    'Exclusive discounts for new customers',
    'Same Day Dispatch',
    'Order above $75 for free shipping',
    'Upto 15% off',
    'Free Delivery',
    'Exclusive discounts for new customers',
    'Same Day Dispatch',
    'Order above $75 for free shipping',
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
