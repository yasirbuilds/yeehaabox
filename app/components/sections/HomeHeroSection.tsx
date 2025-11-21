import {useCallback, useEffect, useRef, useState} from 'react';
import {Link} from '@remix-run/react';
// @ts-ignore
import EmblaCarousel from 'embla-carousel';
import Fade from 'embla-carousel-fade';
import {motion} from 'framer-motion';

const slides = [
  {
    img: '/image/Hero__1.png',
    title: 'Transform Your Workouts with Australia’s',
    subtitle: 'Best Home Gym Equipment & Fitness Gear',
    desc: 'From dumbbells and resistance bands to cardio machines and performance apparel, Yeehaa Box makes it easy to build your dream home gym. Discover high-quality fitness equipment trusted by Australians.',
    buttonText: 'Shop Fitness Collection',
    link: '/categories/fitness',
  },
  // {
  //   img: '/image/Feed_3.png',
  //   title: 'Redefine Your Living Spaces with Modern,',
  //   subtitle: 'Affordable & Stylish Furniture in Australia',
  //   desc: 'Upgrade your home with beautifully designed sofas, dining sets, beds, and smart storage solutions. At Yeehaa Box, we bring functional, durable, and stylish furniture to every room.',
  //   buttonText: 'Explore Furniture Deals',
  //   link: '/categories/furniture',
  // },
  // {
  //   img: '/image/Feed_1.png',
  //   title: 'Give Your Pets the Care They Deserve',
  //   subtitle: 'with Premium Food, Toys & Essentials in Australia',
  //   desc: 'From nutritious meals to cozy beds, fun toys, and grooming supplies, Yeehaa Box is your trusted pet store for happy, healthy pets. Shop the best brands, curated with love.',
  //   buttonText: 'Browse Pet Supplies',
  //   link: '/categories/pets',
  // },
  // {
  //   img: '/image/Yeeha-Hero-4.webp',
  //   title: 'Give Your Pets the Care They Deserve',
  //   subtitle: 'with Premium Food, Toys & Essentials in Australia',
  //   desc: 'From nutritious meals to cozy beds, fun toys, and grooming supplies, Yeehaa Box is your trusted pet store for happy, healthy pets. Shop the best brands, curated with love.',
  //   buttonText: 'Browse Pet Supplies',
  //   link: '/categories/pets',
  // },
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
    <motion.section
      className="relative md:h-[90vh] h-[23vh] overflow-hidden mx-4 md:mx-12 rounded-2xl mt-4 z-10"
      initial={{opacity: 0, y: 20}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.8, ease: 'easeOut'}}
    >
      <div className="embla relative z-10" ref={emblaRef}>
        <div className="embla__container flex">
          {/* Slider images */}
          {slides.map((slide, idx) => (
            <div
              className={`embla__slide flex-shrink-0 w-full h-[23vh] md:h-[90vh] md:bg-right bg-no-repeat bg-center relative`}
              key={slide.img}
              style={{
                backgroundImage: `url('${slide.img}')`,
                backgroundSize: 'cover',
              }}
            >
              {/* Gradient overlay for each slide */}
              {/* <div className="absolute inset-0 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/60 rounded-2xl" /> */}
              {/* Overlay content */}
              <div className="flex flex-col justify-end h-full md:pl-16 px-4 md:px-0 pt-6 relative z-10">
                <motion.div
                  initial={{opacity: 0, y: 40}}
                  animate={{
                    opacity: selectedIndex === idx ? 1 : 0,
                    y: selectedIndex === idx ? 0 : 40,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: selectedIndex === idx ? 0.3 : 0,
                    ease: 'easeOut',
                  }}
                >
                  {/* <motion.h1
                    className="md:!text-6xl text-white !mb-5 hidden md:block"
                    initial={{opacity: 0, y: 30}}
                    animate={{
                      opacity: selectedIndex === idx ? 1 : 0,
                      y: selectedIndex === idx ? 0 : 30,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: selectedIndex === idx ? 0.4 : 0,
                      ease: 'easeOut',
                    }}
                  >
                    {slide.title} <br />
                    <span className="!w-5/12 md:w-full">{slide.subtitle}</span>
                  </motion.h1>
                  <motion.h1
                    className="!text-3xl text-white !mb-5 md:hidden"
                    initial={{opacity: 0, y: 30}}
                    animate={{
                      opacity: selectedIndex === idx ? 1 : 0,
                      y: selectedIndex === idx ? 0 : 30,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: selectedIndex === idx ? 0.4 : 0,
                      ease: 'easeOut',
                    }}
                  >
                    {slide.title}
                    <span className="!w-5/12 md:w-full ml-2">
                      {slide.subtitle}
                    </span>
                  </motion.h1>
                  <motion.p
                    className="md:text-2xl text-base text-white !mb-7 md:w-10/12"
                    initial={{opacity: 0, y: 20}}
                    animate={{
                      opacity: selectedIndex === idx ? 1 : 0,
                      y: selectedIndex === idx ? 0 : 20,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: selectedIndex === idx ? 0.6 : 0,
                      ease: 'easeOut',
                    }}
                  >
                    {slide.desc}
                  </motion.p> */}
                  <motion.div
                    initial={{opacity: 0, y: 20}}
                    animate={{
                      opacity: selectedIndex === idx ? 1 : 0,
                      y: selectedIndex === idx ? 0 : 20,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: selectedIndex === idx ? 0.8 : 0,
                      ease: 'easeOut',
                    }}
                  >
                    {/* <Link to={slide.link} className="inline-block w-fit">
                      <motion.button
                        className="bg-[#F5A759] py-2.5 px-8 cursor-pointer rounded-full font-semibold text-black/80"
                        whileHover={{scale: 1.05, backgroundColor: '#E6965A'}}
                        whileTap={{scale: 0.95}}
                        transition={{duration: 0.2}}
                      >
                        {slide.buttonText}
                      </motion.button>
                    </Link> */}
                  </motion.div>
                </motion.div>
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
      {slides.length > 1 && (
        <motion.div
          className="absolute md:bottom-8 bottom-4 md:right-12 right-1/2 flex gap-2 z-10"
          initial={{opacity: 0, x: 20}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.8, delay: 1}}
        >
          {slides.map((_, idx) => (
          <motion.button
            key={idx}
            className={` rounded-full ${selectedIndex === idx ? 'bg-[#FDFAF7] w-2 h-2 md:h-2.5 md:w-32' : 'bg-[#FDFAF7]/40 w-2 h-2 md:h-2.5 md:w-5'}`}
            onClick={() => scrollTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            whileHover={{scale: 1.1}}
            whileTap={{scale: 0.9}}
            transition={{duration: 0.2}}
          />
        ))}
        </motion.div>
      )}
    </motion.section>
  );
};

export default HomeHeroSection;
