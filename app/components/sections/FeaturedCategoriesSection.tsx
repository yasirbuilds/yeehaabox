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
      <div className="flex flex-col gap-2">
        <h2 className="md:text-[42px] text-4xl">
          Featured Categories
        </h2>
        <p className='text-[#0C0E12]/65'>Handpicked furniture pieces just added to our store — explore what’s trending now.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 md:gap-8 gap-3 mt-12">
        {collections.map((item, index) => (
          <div className="" key={index}>
            <Link
              to={`collections/${item.handle}`}
              className="md:h-[320px] h-[160px] flex items-center justify-center bg-contain bg-no-repeat bg-center bg-white rounded-full"
              style={{backgroundImage: `url(${item.image?.url})`}}
            ></Link>
            <h3 className="md:text-2xl text-lg !capitalize text-center text-black mt-4">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
      <div className='mt-14 flex justify-center'>
        <Link to="/collections" className="inline-block w-fit">
          <button className="bg-[#F5A759] py-3 px-6 cursor-pointer rounded-full font-semibold text-black/80">
            Explore More
          </button>
        </Link>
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
