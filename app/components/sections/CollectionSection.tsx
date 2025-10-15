import {Link} from '@remix-run/react';
import {motion} from 'framer-motion';

const CollectionSection = () => {
  return (
    <motion.section 
      className="pt-16 mx-4 md:mx-12 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="md:text-[42px] text-3xl text-black">Shop by Collection</h2>
      <div className="flex flex-col md:flex-row gap-8 mt-6">
        <motion.div 
          className="md:w-1/2 md:h-[760px] h-[350px]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            className="h-full bg-[url('/image/Col_Img_1.svg')] bg-cover bg-center rounded-2xl"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="h-full flex flex-col justify-end md:px-8 px-4 pb-10">
              <motion.h4 
                className="md:text-xl text-lg mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Comfort Meets Elegance
              </motion.h4>
              <motion.div 
                className="flex flex-col md:flex-row gap-4 justify-between md:items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <h2 className="md:text-4xl text-2xl">Home Furnishings</h2>
                <Link to="/categories/furniture" className="inline-block w-fit">
                  <motion.button 
                    className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80"
                    whileHover={{ scale: 1.05, backgroundColor: "#E6965A" }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    See Collection
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="md:w-1/2 md:h-[730px] h-[700px] space-y-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div 
            className="h-1/2 bg-[url('/image/fitness_cat_.webp')] bg-cover bg-center rounded-2xl relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className='absolute inset-0 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/80 z-0 rounded-2xl' />
            <div className="h-full flex flex-col justify-end md:px-8 px-4 pb-10 relative z-10">
              <motion.h4 
                className="md:text-xl text-lg mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                Gear Up for Greatness
              </motion.h4>
              <motion.div 
                className="flex flex-col md:flex-row gap-4 justify-between md:items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h2 className="md:text-4xl text-2xl">Fitness Equipment</h2>
                <Link to="/categories/fitness" className="inline-block w-fit">
                  <motion.button 
                    className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80"
                    whileHover={{ scale: 1.05, backgroundColor: "#E6965A" }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    See Collection
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
          <motion.div 
            className="h-1/2 bg-[url('/image/pet_cat.jpg')] bg-cover bg-center rounded-2xl relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className='absolute inset-0 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/70 z-0 rounded-2xl' />
            <div className="h-full flex flex-col justify-end md:px-8 px-4 pb-10 relative z-10">
              <motion.h4 
                className="md:text-xl text-lg mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                Pamper Your Pets
              </motion.h4>
              <motion.div 
                className="flex flex-col md:flex-row gap-4 justify-between md:items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <h2 className="md:text-4xl text-2xl">Pet Supplies</h2>
                <Link to="/categories/pets" className="inline-block w-fit">
                  <motion.button 
                    className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80"
                    whileHover={{ scale: 1.05, backgroundColor: "#E6965A" }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    See Collection
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CollectionSection;
