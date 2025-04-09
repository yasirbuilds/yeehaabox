import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const DummyData = [
  {
    image: '/Images/Blog_Dummy_Image.webp',
    heading: 'Fitness centers and the future of personalized diets',
    title: 'Blog',
    date: 'Oct 8, 2024',
  },
  {
    image: '/Images/Blog_Dummy_Image.webp',
    heading: 'Fitness centers and the future of personalized diets',
    title: 'Blog',
    date: 'Oct 8, 2024',
  },
  {
    image: '/Images/Blog_Dummy_Image.webp',
    heading: 'Fitness centers and the future of personalized diets',
    title: 'Blog',
    date: 'Oct 8, 2024',
  },
  {
    image: '/Images/Blog_Dummy_Image.webp',
    heading: 'Fitness centers and the future of personalized diets',
    title: 'Blog',
    date: 'Oct 8, 2024',
  },
];

const RecentBlogSection = () => {
  const [emblaRef] = useEmblaCarousel(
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
    <section className="md:pb-12 md:pt-20 pt-10 px-4 md:px-16">
      <div className="flex flex-col items-center gap-5">
        <h2 className="text-[42px] uppercase text-center hidden md:block">
          Check Our Recent Articles
        </h2>
        <h2 className="text-4xl uppercase text-center md:hidden">
          Check Our <br />
          Recent Articles
        </h2>
        <p className="text-center text-[#7F7979] md:w-[40%] mx-auto">
          Adipiscing elit, sed do euismod tempor incidunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam.
        </p>
      </div>

      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex gap-5">
          {DummyData.map((item, index) => (
            <div
              key={index}
              className="embla__slide flex-grow-0 flex-shrink-0 basis-full md:basis-[24%]"
            >
              <div className="h-full flex flex-col md:mt-8 mt-5">
                <div className="flex-1 flex items-center">
                  <Image
                    src={item.image}
                    alt={item.heading}
                    className="object-cover w-full h-auto max-h-[370px]"
                  />
                </div>
                <div className="text-sm flex items-center gap-5 mb-1">
                  <h4 className="font-semibold text-[#171414] mb-1 uppercase">
                    {item.title}
                  </h4>
                  <p className="text-[#7F7979] uppercase">{item.date}</p>
                </div>
                <h3 className="md:text-xl text-lg font-semibold uppercase mb-8">
                  {item.heading}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentBlogSection;
