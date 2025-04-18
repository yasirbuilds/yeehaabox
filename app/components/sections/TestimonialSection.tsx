import React, {useCallback, useEffect} from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {Image} from '@shopify/hydrogen';
import {TESTIMONIAL_SECTION} from 'utils/data/testimonialsSection';

const TestimonialsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    slidesToScroll: 1,
    breakpoints: {
      '(max-width: 768px)': {slidesToScroll: 1},
    },
    loop: false,
    align: 'start',
  });

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [prevBtnEnabled, setPrevBtnEnabled] = React.useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = React.useState(true);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback((emblaApi: any) => {
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="md:py-20 py-12 px-4 md:px-16">
      <div className="flex items-center justify-between md:mr-10">
        <div>
          <h2 className="md:text-[42px] text-4xl uppercase md:text-center !mb-1">
            Our Customer Feedback
          </h2>
          <p className="text-[#133240] md:text-xl">
            Don't take our word for it. Trust our customers
          </p>
        </div>
        <div className="md:flex gap-2 hidden">
          <button
            onClick={scrollPrev}
            disabled={!prevBtnEnabled}
            className={`py-1 px-2 rounded flex items-center justify-between transition-colors w-[100px] ${
              prevBtnEnabled
                ? 'border border-black text-black cursor-pointer'
                : 'border border-gray-300 text-gray-400 cursor-not-allowed'
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke={prevBtnEnabled ? 'black' : '#9CA3AF'}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Previous
          </button>
          <button
            onClick={scrollNext}
            disabled={!nextBtnEnabled}
            className={`py-1 px-2 rounded flex items-center justify-between transition-colors w-[80px] ${
              nextBtnEnabled
                ? 'border border-black text-black cursor-pointer'
                : 'border border-gray-300 text-gray-400 cursor-not-allowed'
            }`}
          >
            Next
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke={nextBtnEnabled ? 'black' : '#9CA3AF'}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="embla overflow-hidden mt-7" ref={emblaRef}>
        <div className="embla__container flex gap-3">
          {TESTIMONIAL_SECTION.map((item, index) => (
            <div
              key={index}
              className="embla__slide flex-shrink-0 flex-grow-0 basis-full md:basis-[28.5%] py-2 px-2"
            >
              <div className="flex flex-col shadow-all md:p-7 p-4 rounded-2xl h-full">
                <div className="flex justify-between md:items-center">
                  <Image
                    src={item.avatar}
                    alt="Avatar"
                    width={60}
                    height={60}
                    className="md:h-[60px] h-[80px] md:w-[60px] w-[80px]"
                  />
                  <div className="flex items-center gap-1.5">
                    {item.starImage.map((img, starIndex) => (
                      <Image
                        key={starIndex}
                        src={img}
                        alt="Star"
                        width={30}
                        height={30}
                        className="md:h-[24px] md:w-[24px] h-[30px] w-[30px]"
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-5 mb-2 mt-3">
                  <h4 className="text-lg font-semibold text-[#133240] uppercase">
                    {item.name}
                  </h4>
                </div>
                <p className="text-[#133240] font-medium flex-grow mb-4 text-sm md:text-base">
                  {item.review}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
