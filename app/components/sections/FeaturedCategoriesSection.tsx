import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';

interface Collection {
  id: string;
  title: string;
  handle: string;
  image?: {
    url: string;
    altText?: string;
  };
  metafield?: {
    value: string;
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
  const allCollections = data
    ?.map(({node}) => node)
    ?.filter((collection) => collection.handle !== 'frontpage');

  // Filter and limit collections by category
  const furnitureCollections = allCollections
    .filter((collection) => collection.metafield?.value === 'Furniture')
    .slice(0, 4);
  const fitnessCollections = allCollections
    .filter((collection) => collection.metafield?.value === 'Fitness')
    .slice(0, 4);
  const petsCollections = allCollections
    .filter((collection) => collection.metafield?.value === 'Pets')
    .slice(0, 4);

  // Order: Furniture first, then Fitness, then Pets
  const collections = [...furnitureCollections, ...fitnessCollections, ...petsCollections];
  return (
    <motion.section 
      className="py-20 px-4 md:px-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="flex flex-col gap-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h2 className="md:text-[42px] text-3xl">Shop by Category</h2>
        <p className="text-[#0C0E12]/65 md:w-8/12">
          Gear up with premium fitness equipment, apparel, and supplements; redefine your living space with modern, functional furniture and treat your furry friends with quality food, toys, and care essentials.
        </p>
      </motion.div>
      <div className="grid grid-cols-2 md:grid-cols-4 md:gap-8 gap-3 mt-12">
        {collections.map((item, index) => (
          <motion.div 
            className="" 
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ 
              duration: 0.6, 
              delay: 0.4 + (index * 0.1),
              ease: "easeOut"
            }}
          >
            <Link
              to={`collections/${item.handle}`}
              className="md:h-[320px] h-[160px] flex items-center justify-center bg-contain bg-no-repeat bg-center bg-white rounded-full"
              style={{backgroundImage: `url(${item.image?.url})`}}
            >
              <motion.div
                className="w-full h-full rounded-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </Link>
            <motion.h3 
              className="md:text-2xl text-lg !lowecase text-center text-black mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: 0.6 + (index * 0.1) 
              }}
            >
              {item.title}
            </motion.h3>
          </motion.div>
        ))}
      </div>
      <motion.div 
        className="mt-14 flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Link to="/categories" className="inline-block w-fit">
          <motion.button 
            className="bg-[#F5A759] py-3 px-6 cursor-pointer rounded-full font-semibold text-black/80"
            whileHover={{ scale: 1.05, backgroundColor: "#E6965A" }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            Explore All Categories
          </motion.button>
        </Link>
      </motion.div>
    </motion.section>
  );
};

export default FeaturedCategoriesSection;
