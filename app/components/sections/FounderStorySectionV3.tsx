import {Quote, Star} from 'lucide-react';
import {motion} from 'framer-motion';

const FounderStorySectionV3 = () => {
  return (
    <motion.section 
      className="py-16 px-4 md:px-16 bg-white text-black"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div 
            className="bg-[#F5A759] rounded-full p-3 w-fit mx-auto mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.5, 
              delay: 0.3,
              type: "spring",
              stiffness: 200
            }}
          >
            <Quote className="w-6 h-6 text-white" />
          </motion.div>
          <motion.h2 
            className="text-3xl font-bold uppercase !mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Our Story
          </motion.h2>
        </motion.div>

        <div className="relative">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.p 
              className="text-xl leading-relaxed !mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              At Yeehaa Box, we believe that your home, health, and happiness
              should be seamlessly connected. Born in Australia, our vision was
              simple: create an all-in-one shopping destination where families,
              fitness enthusiasts, and pet lovers can find everything they need
              without hopping across multiple stores.
              <br />
              <br />
              With carefully curated collections in modern furniture, premium
              fitness gear, and pet essentials, we help you save time, money,
              and energy—so you can focus on living your best life.
              <br />
              <br />
              We partner with trusted Australian and global brands to ensure
              quality, durability, and style in every product. Whether you’re
              redesigning your living space, building your dream home gym, or
              pampering your furry friend, Yeehaa Box is your go-to marketplace.
              <br />
              <br />
              Shop smarter. Live better. Only at Yeehaa Box.
            </motion.p>

            <motion.div 
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.3, 
                    delay: 1 + (i * 0.1),
                    type: "spring",
                    stiffness: 300
                  }}
                >
                  <Star className="w-5 h-5 text-[#F5A759] fill-current" />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default FounderStorySectionV3;
