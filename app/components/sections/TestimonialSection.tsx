import React, {useCallback, useEffect} from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {Image} from '@shopify/hydrogen';
import {TESTIMONIAL_SECTION} from 'utils/data/testimonialsSection';
import {motion} from 'framer-motion';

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
    <motion.section 
      className="md:pb-20 pb-12 px-4 md:px-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center justify-between md:mr-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="md:text-[42px] text-4xl md:text-center !mb-1">
           What Our Customers Say
          </h2>
          <p className="text-[#133240] md:text-xl">
            Don't take our word for it. Trust our customers
          </p>
        </motion.div>
        <motion.div 
          className="md:flex gap-2 hidden"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.button
            onClick={scrollPrev}
            disabled={!prevBtnEnabled}
            className={`py-1 px-2 rounded flex items-center justify-between transition-colors w-[100px] ${
              prevBtnEnabled
                ? 'border border-black text-black cursor-pointer'
                : 'border border-gray-300 text-gray-400 cursor-not-allowed'
            }`}
            whileHover={prevBtnEnabled ? { scale: 1.05 } : {}}
            whileTap={prevBtnEnabled ? { scale: 0.95 } : {}}
            transition={{ duration: 0.2 }}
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
          </motion.button>
          <motion.button
            onClick={scrollNext}
            disabled={!nextBtnEnabled}
            className={`py-1 px-2 rounded flex items-center justify-between transition-colors w-[80px] ${
              nextBtnEnabled
                ? 'border border-black text-black cursor-pointer'
                : 'border border-gray-300 text-gray-400 cursor-not-allowed'
            }`}
            whileHover={nextBtnEnabled ? { scale: 1.05 } : {}}
            whileTap={nextBtnEnabled ? { scale: 0.95 } : {}}
            transition={{ duration: 0.2 }}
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
          </motion.button>
        </motion.div>
      </div>

      {/* Carousel */}
      <motion.div 
        className="embla overflow-hidden mt-7" 
        ref={emblaRef}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="embla__container flex gap-3">
          {TESTIMONIAL_SECTION.map((item, index) => (
            <motion.div
              key={index}
              className="embla__slide flex-shrink-0 flex-grow-0 basis-full md:basis-[28.5%] py-2 px-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: 0.5 + (index * 0.1),
                ease: "easeOut"
              }}
            >
              <motion.div 
                className="flex flex-col shadow-all md:p-7 p-4 rounded-2xl h-full"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="flex justify-between md:items-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image
                      src={item.avatar}
                      alt="Avatar"
                      width={60}
                      height={60}
                      className="md:h-[60px] h-[80px] md:w-[60px] w-[80px] rounded-full"
                    />
                  </motion.div>
                  <div className="flex items-center gap-1.5">
                    {item.starImage.map((img, starIndex) => (
                      <motion.div
                        key={starIndex}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.2, 
                          delay: 0.6 + (starIndex * 0.05),
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        <Image
                          src={img}
                          alt="Star"
                          width={30}
                          height={30}
                          className="md:h-[24px] md:w-[24px] h-[30px] w-[30px]"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
                <motion.div 
                  className="flex items-center gap-5 mb-2 mt-3"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.7 + (index * 0.1) }}
                >
                  <h4 className="text-lg font-semibold text-[#133240]">
                    {item.name}
                  </h4>
                </motion.div>
                <motion.p 
                  className="text-[#133240] font-medium flex-grow mb-4 text-sm md:text-base"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.8 + (index * 0.1) }}
                >
                  {item.review}
                </motion.p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default TestimonialsSection;
