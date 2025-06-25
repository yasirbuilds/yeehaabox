import {BRAND_SECTION} from 'utils/data/brandSection';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {useMemo} from 'react';

const BrandSection = () => {
  const duplicatedSlides = useMemo(
    () => [...BRAND_SECTION, ...BRAND_SECTION],
    [],
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      dragFree: true,
    },
    [
      Autoplay({
        delay: 2500,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
      }),
    ],
  );

  return (
    <section className="md:py-6">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {duplicatedSlides.map((item, index) => (
            <div
              key={index}
              className="min-w-[50%] md:min-w-[20%] flex flex-col justify-center items-center p-4"
            >
              <div className="flex flex-col items-center gap-2">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-12 h-12 md:w-16 md:h-16 object-contain"
                />
                <div className="text-center font-semibold text-sm md:text-base text-gray-700 uppercase">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
