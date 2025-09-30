import {Link} from '@remix-run/react';
import {motion} from 'framer-motion';

const WhyChooseSection = () => {
  return (
    <motion.section 
      className="md:mt-60 py-16 px-4 md:px-16 bg-gradient-to-br from-blue-50 to-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.h2 
            className="text-4xl font-bold text-[#171414] !mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Why Shop with Yeehaa Box?
          </motion.h2>
        </motion.div>

        <motion.div 
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <ul className="space-y-6 !mb-12">
            <motion.li 
              className="flex items-center justify-center gap-3 text-lg text-[#171414]"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <motion.span 
                className="text-[#F5A759] text-xl"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.8,
                  type: "spring",
                  stiffness: 300
                }}
              >
                ✔
              </motion.span>
              All-in-One Solution – Fitness, home, and pet essentials on one
              trusted platform.
            </motion.li>
            <motion.li 
              className="flex items-center justify-center gap-3 text-lg text-[#171414]"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <motion.span 
                className="text-[#F5A759] text-xl"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.4, 
                  delay: 1,
                  type: "spring",
                  stiffness: 300
                }}
              >
                ✔
              </motion.span>
              Premium Quality – Trusted brands carefully curated for durability
              & style.
            </motion.li>
            <motion.li 
              className="flex items-center justify-center gap-3 text-lg text-[#171414]"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <motion.span 
                className="text-[#F5A759] text-xl"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.4, 
                  delay: 1.2,
                  type: "spring",
                  stiffness: 300
                }}
              >
                ✔
              </motion.span>
              Fast & Reliable Delivery – Nationwide delivery you can count on.
            </motion.li>
          </ul>
          <Link to="#footer">
            <motion.button 
              className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.4, delay: 1.3 }}
            >
              Join Thousands of Happy Shoppers
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WhyChooseSection;
