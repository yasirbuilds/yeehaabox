import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const DummyData = [
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
];

const OurProductsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: 'start',
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  return (
    <section className="py-12 px-4 md:px-16">
      <h2 className="md:text-[42px] text-4xl text-center md:text-start uppercase !mb-8">Our Products</h2>

      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex gap-5">
          {DummyData.map((item, index) => (
            <div
              key={index}
              className="embla__slide flex-grow-0 flex-shrink-0 basis-[calc(100%/1.5)] md:basis-[calc(100%/4)] last:pr-5"
            >
              <div className="h-full flex flex-col">
                <div className="p-12 border border-[#DEDEDE] flex-1 flex items-center">
                  <Image
                    src={item.image}
                    alt={item.name}
                    className="object-cover w-full h-auto max-h-[370px]"
                  />
                </div>
                <div className="mt-2.5">
                  <h4 className="md:text-xl text-lg font-semibold text-[#171414] mb-1">
                    {item.name}
                  </h4>
                  <p className="text-[#7F7979]">{item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProductsSection;