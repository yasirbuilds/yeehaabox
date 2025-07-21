import {useCallback, useEffect, useRef, useState} from 'react';
import {Link} from '@remix-run/react';
// @ts-ignore
import EmblaCarousel from 'embla-carousel';
import {Image} from '@shopify/hydrogen';

const slides = [
  {
    img: '/Images/Home_H_.jpg',
    title: 'Train Strong,',
    subtitle: 'Compete Stronger',
    desc: 'Official Morgan Sports Partner - Authentic Gear Only',
  },
  {
    img: '/Images/Hero_4.jpg',
    title: 'Authorised Morgan',
    subtitle: 'Sports Reseller',
    desc: 'Authorized Morgan Sports Dealer - Genuine Products Guaranteed',
  },
  {
    img: '/Images/Contact_Sec.jpg',
    title: 'Up to 15% Off',
    subtitle: 'Sitewide',
    desc: 'Official Authorized Morgan Sports Retailer',
  },
];

const HomeHeroSection = () => {
  const emblaRef = useRef<HTMLDivElement>(null);
  const [embla, setEmbla] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (emblaRef.current) {
      const emblaApi = EmblaCarousel(emblaRef.current, {loop: true});
      setEmbla(emblaApi);
      emblaApi.on('select', () =>
        setSelectedIndex(emblaApi.selectedScrollSnap()),
      );

      // Auto-slide every 7 seconds
      const interval = setInterval(() => {
        if (emblaApi) emblaApi.scrollNext();
      }, 7000);

      return () => {
        emblaApi.destroy();
        clearInterval(interval);
      };
    }
  }, []);

  const scrollTo = useCallback(
    (idx: number) => {
      if (embla) embla.scrollTo(idx);
    },
    [embla],
  );

  return (
    <section className="relative md:h-screen h-[60vh] overflow-hidden">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex">
          {/* Slider images */}
          {slides.map((slide, idx) => (
            <div
              className={`embla__slide flex-shrink-0 w-full h-[60vh] md:h-screen md:bg-right bg-no-repeat ${
                idx === 0 ? 'md:bg-top' : 'md:bg-center bg-bottom'
              }`}
              key={slide.img}
              style={{
                backgroundImage: `url('${slide.img}')`,
                backgroundSize: 'cover',
              }}
            >
              {/* Overlay content */}
              <div className="flex flex-col justify-center h-full md:pl-16 pl-4 pb-16 bg-black/30">
                <h1 className="md:!text-7xl !text-5xl text-white uppercase !mb-5">
                  {slide.title} <br />
                  <span className="!w-5/12 md:w-full">{slide.subtitle}</span>
                </h1>
                <p className="md:text-2xl text-xl text-white !mb-7">
                  {slide.desc}
                </p>
                <Link to="/collections" className="inline-block w-fit">
                  <button className="uppercase bg-[#FD6E0E] text-white py-3 md:w-[200px] w-[160px] cursor-pointer">
                    Explore Now
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Made in Australia Tag */}
      <div className="absolute top-8 right-8 bg-[#FD6E0E  border border-[#FD6E0E] rounded-full flex flex-col items-center justify-center gap-1 md:w-[100px] md:h-[100px] w-[80px] h-[80px]">
        <div className="">
          <Image src="/Images/Flag.png" alt="Flag" width={25} height={16} />
        </div>
        <span className="md:text-sm text-xs font-semibold text-center leading-tight text-[#FD6E0E]">
          Australian Owned & Operated
        </span>
      </div>
      {/* Dots navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 md:h-2.5 md:w-2.5 rounded-full ${selectedIndex === idx ? 'bg-[#FD6E0E]' : 'bg-white/60'}`}
            onClick={() => scrollTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HomeHeroSection;
