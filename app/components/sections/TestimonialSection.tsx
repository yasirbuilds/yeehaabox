import {TESTIMONIAL_SECTION} from 'utils/data/testimonialsSection';
import {motion} from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  profile_photo_url?: string;
}

interface TestimonialsSectionProps {
  googleReviews?: GoogleReview[];
}

const TestimonialsSection = ({googleReviews}: TestimonialsSectionProps) => {
  const reviews =
    googleReviews && googleReviews.length > 0
      ? googleReviews.map((review) => ({
          avatar: review.profile_photo_url || '/Images/avatar.png',
          starImage: Array(review.rating).fill('/Images/Star.svg'),
          name: review.author_name,
          review: review.text,
        }))
      : [...TESTIMONIAL_SECTION];

  // Responsive Embla carousel for both mobile and desktop
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: 'start',
      containScroll: 'trimSnaps',
      skipSnaps: false,
      dragFree: false,
    },
    [
      Autoplay({
        delay: 4000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  // Function to truncate text for mobile
  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  return (
    <motion.section
      className="md:pb-20 pb-12 px-4 md:px-16"
      initial={{opacity: 0}}
      whileInView={{opacity: 1}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.8}}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <motion.div
          initial={{opacity: 0, x: -30}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6, delay: 0.2}}
        >
          <h2 className="md:text-[42px] text-3xl !mb-1">
            What Our Customers Say
          </h2>
          <p className="text-[#133240] md:text-xl">
            Don't take our word for it. Trust our customers
          </p>
        </motion.div>

        {/* View All Reviews Button */}
        <motion.button
          onClick={() =>
            window.open(
              'https://www.google.com/search?q=yeehaa+box+reviews',
              '_blank',
            )
          }
          className="bg-[#F5A759] text-black/80 px-6 py-2 rounded-lg font-medium text-sm flex items-center w-fit gap-2  mt-5 md:mt-0"
          initial={{opacity: 0, x: 30}}
          whileInView={{opacity: 1, x: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6, delay: 0.3}}
        >
          View All Reviews
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </motion.button>
      </div>

      {/* Responsive Carousel */}
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex pb-6 md:pb-10 pt-4" style={{ gap: '1rem' }}>
          {reviews.map((item, index) => (
            <motion.div
              key={index}
              className="embla__slide flex-shrink-0 w-[83.33%] md:w-[33.33%] mr-4 md:mr-6" // 1.2 cards on mobile, 3 cards on desktop with consistent margin
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{delay: index * 0.1}}
            >
              <div className="relative h-64 md:h-80"> {/* Responsive height */}
                <div className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg md:shadow-xl hover:shadow-xl transition-all duration-300 border-l-8 border-[#F5A759] h-full flex flex-col">
                  <p className="text-[#133240] text-sm md:text-base leading-relaxed font-medium italic flex-1 mb-4 md:mb-6">
                    {/* Show truncated text on mobile, full text on desktop */}
                    <span className="md:hidden">{truncateText(item.review, 200)}</span>
                    <span className="hidden md:block">{truncateText(item.review, 300)}</span>
                  </p>
                  <div className="flex items-center gap-3 md:gap-4 mt-auto">
                    <img
                      src={item.avatar}
                      alt={`${item.name} avatar`}
                      className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/Images/avatar.png';
                      }}
                    />
                    <div>
                      <h4 className="font-bold text-[#133240] mb-1 text-base md:text-lg">
                        {item.name}
                      </h4>
                      <div className="flex gap-1">
                        {item.starImage.slice(0, 5).map((_, i) => (
                          <span key={i} className="text-yellow-400 text-sm md:text-lg">
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default TestimonialsSection;
