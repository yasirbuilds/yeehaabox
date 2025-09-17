import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {INSPIRED_SECTION} from 'utils/data/inspiredSection';
import {motion} from 'framer-motion';

const InspiredSection = () => {
  return (
    <motion.section 
      className="pt-12 px-4 md:px-16 flex flex-col-reverse md:flex-row-reverse justify-between items-center md:gap-16 gap-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="md:w-1/2 w-full flex flex-col justify-between"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div>
          <motion.h3 
            className="md:text-5xl text-3xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {INSPIRED_SECTION.title}
          </motion.h3>
          <motion.p 
            className="!my-10 text-sm md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {INSPIRED_SECTION.description}
          </motion.p>
          <div className="flex flex-col gap-4 mb-10">
            {INSPIRED_SECTION.numberData.map((item, index) => (
              <motion.ul 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.6 + (index * 0.1) 
                }}
              >
                <li className="flex items-start gap-2">
                  <motion.span 
                    className=""
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.3, 
                      delay: 0.7 + (index * 0.1),
                      type: "spring",
                      stiffness: 200
                    }}
                  >
                    ✔
                  </motion.span>
                  <span>{item}</span>
                </li>
              </motion.ul>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <Link to="/collections">
              <motion.button 
                className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
               Start Shopping Today
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </motion.div>
      <motion.div 
        className="md:w-1/2 w-full md:h-auto flex flex-col justify-between relative"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.div 
          className="mb-4"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Image
            src={INSPIRED_SECTION.rightImage}
            alt=""
            width={500}
            height={420}
            className="h-full w-full object-cover !rounded-xl"
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default InspiredSection;
