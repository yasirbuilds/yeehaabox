import {Quote, Star} from 'lucide-react';

const FounderStorySectionV3 = () => {
  return (
    <section className="py-16 px-4 md:px-16 bg-white text-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="bg-[#F5A759] rounded-full p-3 w-fit mx-auto mb-4">
            <Quote className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold uppercase !mb-4">Our Story</h2>
        </div>

        <div className="relative">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-xl leading-relaxed !mb-8">
              At YeehaaBox, we believe that your home, health, and happiness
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
              pampering your furry friend, YeehaaBox is your go-to marketplace.
              <br />
              <br />
              Shop smarter. Live better. Only at YeehaaBox.
            </p>

            <div className="flex justify-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#F5A759] fill-current" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderStorySectionV3;
