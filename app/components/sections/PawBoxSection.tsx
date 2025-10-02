import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';

const PawBoxSection = () => {
  return (
    <motion.section 
      className="py-12 px-4 md:px-16 flex flex-col md:flex-row-reverse justify-between items-center md:gap-16 gap-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="md:w-1/2 w-full flex flex-col justify-between"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div>
          <motion.h3 
            className="md:text-[42px] text-4xl text-[#171414]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Pet Love Simplified
          </motion.h3>
          <motion.p 
            className="text-[#7F7979] !my-10 text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            PawBox is dedicated to pet parents—bringing quality beds, feeding
            essentials, and accessories that keep tails wagging. Surveys show
            92% pet happiness satisfaction with Yeehaa Box curated pet range.
          </motion.p>
          <Link to={`/categories/pets`}>
            <motion.button 
              className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.4, delay: 0.8 }}
            >
              Browse PawBox Essentials
            </motion.button>
          </Link>
        </div>
      </motion.div>
      <motion.div 
        className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="mb-4">
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Image
              src="/image/pawbox_.png"
              alt=""
              width={500}
              height={440}
              className="h-full w-full object-cover !rounded-xl"
            />
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default PawBoxSection;
