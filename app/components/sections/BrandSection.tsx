import {Image} from '@shopify/hydrogen';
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
              className="min-w-[50%] md:min-w-[20%] flex justify-center"
            >
              <Image
                src={item}
                alt={`Brand logo ${index}`}
                width={160}
                height={160}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
