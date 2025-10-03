import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {Link} from '@remix-run/react';
import {motion} from 'framer-motion';

interface BlogArticle {
  node: {
    id: string;
    title: string;
    handle: string;
    publishedAt: string;
    tags?: string[];
    image: {
      url: string;
      altText?: string;
    };
  };
}

interface BlogNode {
  node: {
    id: string;
    title: string;
    handle: string;
    articles: {
      edges: BlogArticle[];
    };
  };
}

interface RecentBlogSectionProps {
  data: BlogNode[];
}

const RecentBlogSection: React.FC<RecentBlogSectionProps> = ({data}) => {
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

  // Get all articles from all blogs and flatten them into a single array
  const articles = data?.flatMap(blog => 
    blog.node.articles.edges.map(article => ({
      ...article,
      blogHandle: blog.node.handle
    }))
  ) || [];

  // Format date to MMM D, YYYY
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.section 
      className="md:pb-12 md:pt-20 pt-10 px-4 md:px-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="flex flex-col md:items-center gap-5"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-[42px] text-center hidden md:block">
          Check Our Recent Articles
        </h2>
        <h2 className="text-3xl md:hidden">
          Check Our <br />
          Recent Articles
        </h2>
        <p className="md:text-center text-[#7F7979] md:w-[40%] md:mx-auto">
        Stay updated with the latest tips, training guides, and stories from the world of boxing and fitness. Read our newest blog posts to level up your game.
        </p>
      </motion.div>

      <motion.div 
        className="embla overflow-hidden" 
        ref={emblaRef}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="embla__container flex gap-5">
          {articles.map((article, index) => (
            <motion.div
              key={article.node.id}
              className="embla__slide flex-grow-0 flex-shrink-0 basis-full md:basis-[24%]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: 0.5 + (index * 0.1),
                ease: "easeOut"
              }}
            >
              <Link
                to={`/blogs/${article.blogHandle}/${article.node.handle}`}
                className="block"
              >
                <motion.div 
                  className="h-full flex flex-col md:mt-8 mt-5"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <motion.div 
                    className="flex items-center h-[350px]"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <Image
                      src={article.node.image?.url || '/Images/Blog_Dummy_Image.webp'}
                      alt={article.node.image?.altText || article.node.title}
                      className="object-cover w-full h-full rounded-lg"
                    />
                  </motion.div>
                  <motion.div 
                    className="text-sm flex items-center justify-between gap-5 mb-1 mt-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.7 + (index * 0.1) 
                    }}
                  >
                    <h4 className="font-semibold text-[#171414] mb-1">
                      {article.node.tags?.[0] || 'Blog'}
                    </h4>
                    <p className="text-[#7F7979]">
                      {formatDate(article.node.publishedAt)}
                    </p>
                  </motion.div>
                  <motion.h3 
                    className="md:text-xl text-lg font-semibold mb-8"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.8 + (index * 0.1) 
                    }}
                  >
                    {article.node.title}
                  </motion.h3>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default RecentBlogSection;
