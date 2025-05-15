import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';

interface Collection {
  id: string;
  title: string;
  handle: string;
  image?: {
    url: string;
    altText?: string;
  };
}

interface ShopCategorySectionProps {
  data: {
    node: Collection;
  }[];
}

const FeaturedCategoriesSection: React.FC<ShopCategorySectionProps> = ({
  data,
}) => {
  const collections = data
    ?.map(({node}) => node)
    ?.filter((collection) => collection.handle !== 'frontpage');
  return (
    <section className="py-12 px-4 md:px-16">
      <div className="flex md:justify-between justify-center items-center">
        <h2 className="md:text-[42px] text-4xl uppercase">
          Featured categories
        </h2>
        <div className="md:flex items-center gap-2 hidden">
          <Link to="/collections" className="md:text-lg uppercase">
            Explore Collections
          </Link>
          <Image
            src="/Images/Right_Arrow_Black.svg"
            alt="Right_Arrow"
            width={19}
            height={20}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 md:gap-5 gap-3 mt-7">
        {collections.map((item, index) => (
          <div className="" key={index}>
            <Link
              to={`collections/${item.handle}`}
              className="md:h-[370px] h-[160px] flex items-end bg-contain bg-no-repeat bg-center"
              style={{backgroundImage: `url(${item.image?.url})`}}
            ></Link>
            <h3 className="md:text-2xl text-lg uppercase text-black">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center gap-2 md:hidden mt-12">
        <Link to="/collections" className="md:text-lg uppercase">
          Explore Collections
        </Link>
        <Image
          src="/Images/Right_Arrow_Black.svg"
          alt="Right_Arrow"
          width={19}
          height={20}
        />
      </div>
    </section>
  );
};

export default FeaturedCategoriesSection;
