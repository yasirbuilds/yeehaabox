import {Image} from '@shopify/hydrogen';

const SideBySideSection = () => {
  return (
    <section className="py-12 px-4 md:px-16">
      <div className="flex flex-col items-center gap-7">
        <h2 className="md:text-[42px] text-4xl uppercase text-center text-[#171414] md:w-5/12 mx-auto">
          Whether you're looking to play, train, or simply stay fit, we have
          something for everyone.
        </h2>
        <p className="text-center text-[#7F7979] md:w-[75%] mx-auto md:text-base text-sm">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
          qui ratione voluptatem sequi nesciunt.
        </p>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-center md:gap-12 gap-6 md:mt-20 mt-10">
        <div className="md:w-1/2 w-full md:h-[500px] h-[250px]">
          <Image
            src="/Images/Healthy_Image.webp"
            alt=""
            height={500}
            width={500}
            className="w-full h-full"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="md:text-[42px] text-4xl uppercase text-[#171414]">
            Shaping the healthy future
          </h2>
          <p className="text-[#7F7979] !pt-4 !pb-8 md:text-base text-sm">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit, sed quia consequuntur magni dolores
            eos qui ratione voluptatem sequi nesciunt.
          </p>
          <p className="text-[#7F7979] md:text-base text-sm">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SideBySideSection;
