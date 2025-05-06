import {Image} from '@shopify/hydrogen';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import {Link} from '@remix-run/react';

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
        Stay updated with the latest tips, training guides, and stories from the world of boxing and fitness. Read our newest blog posts to level up your game.
        </p>
      </div>

      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex gap-5">
          {articles.map((article, index) => (
            <Link
              to={`/blogs/${article.blogHandle}/${article.node.handle}`}
              key={article.node.id}
              className="embla__slide flex-grow-0 flex-shrink-0 basis-full md:basis-[24%]"
            >
              <div className="h-full flex flex-col md:mt-8 mt-5">
                <div className="flex-1 flex items-center">
                  <Image
                    src={article.node.image?.url || '/Images/Blog_Dummy_Image.webp'}
                    alt={article.node.image?.altText || article.node.title}
                    className="object-cover w-full h-[370px]"
                  />
                </div>
                <div className="text-sm flex items-center gap-5 mb-1">
                  <h4 className="font-semibold text-[#171414] mb-1 uppercase">
                    {article.node.tags?.[0] || 'Blog'}
                  </h4>
                  <p className="text-[#7F7979] uppercase">
                    {formatDate(article.node.publishedAt)}
                  </p>
                </div>
                <h3 className="md:text-xl text-lg font-semibold uppercase mb-8">
                  {article.node.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentBlogSection;
