import {Image} from '@shopify/hydrogen';

const TextImageSection = () => {
  return (
    <section className="md:py-12 py-6 px-4 md:px-16">
      <div className="flex items-center md:gap-5 gap-2 md:leading-[160px] leading-[50px]">
        {/* <div className="md:w-[370px] w-[100px] md:h-[130px] h-[40px]">
          <Image
            src="/Images/image_text_1.webp"
            alt=""
            width={370}
            height={130}
            className="object-cover h-full w-full"
          />
        </div> */}
        <h2 className="md:text-[140px] text-[34px] uppercase">
          UNLEASH the full
        </h2>
      </div>
      <div className="flex justify-end md:gap-8 gap-2 items-center md:leading-[160px] leading-[50px]">
        <h2 className="md:text-[140px] text-[34px] uppercase">potential</h2>
        {/* <div className="md:w-[200px] w-[50px] md:h-[130px] h-[40px]">
          <Image
            src="/Images/image_text_2.webp"
            alt=""
            width={200}
            height={130}
            className="h-full w-full"
          />
        </div> */}
        <h2 className="md:text-[140px] text-[34px] uppercase">of</h2>
        {/* <div className="md:w-[200px] w-[50px] md:h-[130px] h-[40px]">
          <Image
            src="/Images/image_text_3.webp"
            alt=""
            width={200}
            height={130}
            className="h-full w-full"
          />
        </div> */}
        <h2 className="md:text-[140px] text-[34px] uppercase">your</h2>
        {/* <div className="md:w-[200px] w-[50px] md:h-[130px] h-[40px]">
          <Image
            src="/Images/image_text_3.webp"
            alt=""
            width={200}
            height={130}
            className="h-full w-full"
          />
        </div> */}
      </div>
      <div className="md:leading-[160px] leading-[50px]">
        <h2 className="md:text-[140px] text-[34px] uppercase">
          spirit with us.
        </h2>
      </div>
    </section>
  );
};

export default TextImageSection;
