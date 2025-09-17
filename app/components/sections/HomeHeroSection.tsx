import {useCallback, useEffect, useRef, useState} from 'react';
import {Link} from '@remix-run/react';
// @ts-ignore
import EmblaCarousel from 'embla-carousel';
import Fade from 'embla-carousel-fade';

const slides = [
  {
    img: '/image/Home_Hero_1.png',
    title: 'Australia’s One-Stop Hub for',
    subtitle: 'Furniture, Fitness & Pet Essentials',
    desc: 'Discover everything you need to create a home you love, a lifestyle you enjoy, and a bond your pets deserve—all in one place.',
    buttonText: 'Shop All Collections',
    link: '/collections',
  },
  {
    img: '/image/Home_Hero_2.jpg',
    title: 'Comfort Meets Elegance',
    subtitle: 'For Every Room in Your Home',
    desc: 'From cozy sofas to statement rugs, explore our collection designed to bring warmth and sophistication into your living spaces.',
    buttonText: 'Explore Furniture',
    link: '/categories/furniture',
  },
  {
    img: '/image/Home_Hero_3.jpg',
    title: 'Exclusive Savings',
    subtitle: 'Up to 15% Off Furniture',
    desc: 'From stylish furniture to fitness must-haves and pet care essentials—YeehaaBox brings the best of all worlds together, curated for Australian homes and lifestyles.',
    buttonText: 'Shop Fitness',
    link: '/categories/fitness',
  },
  {
    img: '/image/Home_Hero_3.jpg',
    title: 'Exclusive Savings',
    subtitle: 'Up to 15% Off Furniture',
    desc: 'From stylish furniture to fitness must-haves and pet care essentials—YeehaaBox brings the best of all worlds together, curated for Australian homes and lifestyles.',
    buttonText: 'Browse Pet Supplies',
    link: '/categories/pets',
  },
];

const HomeHeroSection = () => {
  const emblaRef = useRef<HTMLDivElement>(null);
  const [embla, setEmbla] = useState<any>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (emblaRef.current) {
      const emblaApi = EmblaCarousel(emblaRef.current, {loop: true}, [Fade()]);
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
    <section className="relative md:h-screen h-[60vh] overflow-hidden mx-4 md:mx-12 rounded-2xl mt-4">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex">
          {/* Slider images */}
          {slides.map((slide, idx) => (
            <div
              className={`embla__slide flex-shrink-0 w-full h-[60vh] md:h-screen md:bg-right bg-no-repeat ${
                idx === 0 ? 'md:bg-center' : 'md:bg-center bg-bottom'
              }`}
              key={slide.img}
              style={{
                backgroundImage: `url('${slide.img}')`,
                backgroundSize: 'cover',
              }}
            >
              {/* Overlay content */}
              <div className="flex flex-col justify-center h-full md:pl-16 pl-4 pb-6 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/80">
                <h1 className="md:!text-7xl !text-4xl text-white !mb-5">
                  {slide.title} <br />
                  <span className="!w-5/12 md:w-full">{slide.subtitle}</span>
                </h1>
                <p className="md:text-2xl text-lg text-white !mb-7 md:w-6/12">
                  {slide.desc}
                </p>
                <Link to={slide.link} className="inline-block w-fit">
                  <button className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80">
                    {slide.buttonText}
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Made in Australia Tag */}
      {/* <div className="absolute top-8 right-8 bg-[#F5A759  border border-[#F5A759] rounded-full flex flex-col items-center justify-center gap-1 md:w-[100px] md:h-[100px] w-[80px] h-[80px]">
        <div className="">
          <Image src="/Images/Flag.png" alt="Flag" width={25} height={16} />
        </div>
        <span className="md:text-sm text-xs font-semibold text-center leading-tight text-[#F5A759]">
          Australian Owned & Operated
        </span>
      </div> */}
      {/* Dots navigation */}
      <div className="absolute bottom-8 right-12 flex gap-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={` rounded-full ${selectedIndex === idx ? 'bg-[#FDFAF7] w-2 h-2 md:h-2.5 md:w-32' : 'bg-[#FDFAF7]/40 w-2 h-2 md:h-2.5 md:w-5'}`}
            onClick={() => scrollTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HomeHeroSection;
