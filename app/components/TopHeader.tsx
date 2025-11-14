import {useState, useEffect} from 'react';

export const TopHeader = () => {
  const promotionalTexts = [
    'Same Day Dispatch',
    'Free Delivery On Fitness Equipment - On Orders Above $75',
    'Black Friday Sale up to 60% off',
    'Same Day Dispatch',
    'Free Delivery On Fitness Equipment - On Orders Above $75',
    'Black Friday Sale up to 60% off'
  ];

  const [Marquee, setMarquee] = useState<any>(null);

  useEffect(() => {
    import('react-fast-marquee').then((mod) => {
      setMarquee(() => mod.default);
    });
  }, []);

  return Marquee ? (
    <div className="w-full text-black/70 overflow-hidden h-[52px] flex justify-center items-center bg-[#F5A759]">
      <Marquee speed={50} gradient={false}>
        {promotionalTexts.map((text, index) => (
          <span key={index} className="text-sm !font-normal mx-20">
            {text}
          </span>
        ))}
      </Marquee>
    </div>
  ) : (
    <div className="w-full text-black/70 overflow-hidden h-[52px] flex justify-center items-center bg-[#F5A759] fixed top-0 z-50">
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
