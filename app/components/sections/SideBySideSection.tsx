import { Link } from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {motion} from 'framer-motion';

const SideBySideSection = () => {
  return (
    <motion.section 
      className="md:pb-20 pb-12 px-4 md:px-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex flex-col-reverse md:flex-row-reverse justify-center items-center md:gap-12 gap-6">
        <motion.div 
          className="md:w-1/2 w-full md:h-[500px] h-[250px]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Image
              src="/Images/Healthy_Image_.jpg"
              alt=""
              height={400}
              width={500}
              className="w-full h-full object-cover !rounded-xl"
            />
          </motion.div>
        </motion.div>
        <motion.div 
          className="md:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.h2 
            className="md:text-[42px] text-4xl text-[#171414]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Fitness at Your Fingertips
          </motion.h2>
          <motion.p 
            className="text-[#7F7979] !my-10 md:text-base text-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
          With FitBox, we’ve equipped thousands of Australians with durable boxing gloves, strength gear, and at-home gym setups. Members report boosted motivation and 40% consistency improvement in workouts.
          </motion.p>
          <Link to={`/categories/fitness`}>
            <motion.button 
              className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.4, delay: 1 }}
            >
             Shop FitBox Gear
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default SideBySideSection;
