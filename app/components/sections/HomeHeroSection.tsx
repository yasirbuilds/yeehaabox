import {Link} from '@remix-run/react';

const HomeHeroSection = () => {
  return (
    <section className="md:bg-[url('/Images/Home_H_.jpg')] bg-[url('/Images/Home_H_.jpg')] bg-cover md:bg-top bg-right bg-no-repeat md:h-screen h-[80vh]">
      <div className="flex flex-col justify-end h-full md:pl-16 pl-4 pb-16">
        <p className='bg-[#FD6E0E] w-fit text-white !px-4 !py-1'>EOFY Sale</p>
        <h1 className="md:!text-7xl !text-[40px] leading-14 md:leading-[1.2] text-white uppercase !mt-3 !mb-7">
          15% OFF ON ALL PRODUCTS <br />
          <span className="!w-5/12 md:w-full">
            FREE SHIPPING ON ALL PRODUCTS
          </span>
        </h1>
        <Link to="/collections" className="inline-block w-fit">
          <button className="uppercase bg-[#FD6E0E] text-white py-3 md:w-[200px] w-[160px] cursor-pointer">
            Explore Now
          </button>
        </Link>
      </div>
    </section>
  );
};

export default HomeHeroSection;
