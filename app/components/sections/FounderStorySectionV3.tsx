import { Quote, Star } from 'lucide-react';

const FounderStorySectionV3 = () => {
  return (
    <section className="py-16 px-4 md:px-16 bg-white text-black">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="bg-[#F5A759] rounded-full p-3 w-fit mx-auto mb-4">
            <Quote className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold uppercase mb-4">Our Story</h2>
        </div>

        <div className="relative">
          <div className="text-center max-w-4xl mx-auto">
            <blockquote className="text-2xl font-light leading-relaxed mb-8 italic">
              "What started as a passion for boxing and fitness grew into something bigger. 
              As dedicated athletes ourselves, we were frustrated seeing fellow Australians 
              waste money on cheap, unreliable gear with no local support."
            </blockquote>
            
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#F5A759] fill-current" />
              ))}
            </div>
            
            <p className="text-xl leading-relaxed">
              Australia deserved better – authentic equipment backed by genuine customer service. 
              That's why we founded YeehaaBox: to bring professional-grade gear to Aussie athletes 
              with the local support you'd expect from your neighbourhood sports shop.
            </p>
          </div>
          
          <div className="absolute md:top-0 -top-10 left-0 text-8xl text-[#F5A759] opacity-60 font-serif">"</div>
          <div className="absolute md:bottom-0 -bottom-6 right-0 text-8xl text-[#F5A759] opacity-60 font-serif rotate-180">"</div>
        </div>
      </div>
    </section>
  );
};

export default FounderStorySectionV3;
