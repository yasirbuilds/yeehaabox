import { Link } from '@remix-run/react';
import {Image} from '@shopify/hydrogen';

const SideBySideSection = () => {
  return (
    <section className="py-12 px-4 md:px-16">
      {/* <div className="flex flex-col items-center gap-7">
        <h2 className="md:text-[42px] text-4xl uppercase text-center text-[#171414] md:w-6/12 mx-auto">
          Whether you're looking to play, train, or simply stay fit, we have
          something for everyone.
        </h2>
        <p className="text-center text-[#7F7979] md:w-[75%] mx-auto md:text-base text-sm">
        Our collaboration with Morgan Sports Australia ensures access to a diverse range of equipment, from boxing gloves and protective gear to strength training essentials. We believe in providing durable, reliable, and performance-driven products that cater to both beginners and seasoned athletes. At Yeehaa Box, quality meets commitment, ensuring you have the tools you need to achieve your fitness goals.
        </p>
      </div> */}
      <div className="flex flex-col md:flex-row justify-center items-center md:gap-12 gap-6">
        <div className="md:w-1/2 w-full md:h-[500px] h-[250px]">
          <Image
            src="/Images/Healthy_Image_.jpg"
            alt=""
            height={500}
            width={500}
            className="w-full h-full object-cover !rounded-xl"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="md:text-[42px] text-4xl text-[#171414]">
            Fitness at Your Fingertips
          </h2>
          <p className="text-[#7F7979] !my-10 md:text-base text-sm">
          With FitBox, we’ve equipped thousands of Australians with durable boxing gloves, strength gear, and at-home gym setups. Members report boosted motivation and 40% consistency improvement in workouts.
          </p>
          <Link to={`/collections/fitbox`}>
            <button className="bg-[#F5A759] py-3 px-8 cursor-pointer rounded-full font-semibold text-black/80 hover:bg-[#E6965A] transition-colors">
             Shop FitBox Gear
            </button>
          </Link>
          {/* <p className="text-[#7F7979] md:text-base text-sm">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p> */}
        </div>
      </div>
    </section>
  );
};

export default SideBySideSection;
