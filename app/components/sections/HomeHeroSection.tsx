import {Link} from '@remix-run/react';

const HomeHeroSection = () => {
  return (
    <section className="md:bg-[url('/Images/Home_H_.jpg')] bg-[url('/Images/Home_H_.jpg')] bg-cover md:bg-top bg-right bg-no-repeat md:h-screen h-[80vh]">
      <div className="flex flex-col justify-end h-full md:pl-16 pl-4 pb-16">
        {/* <p className='bg-[#FD6E0E] w-fit text-white !px-4 !py-1'>EOFY Sale</p> */}
        <h1 className="md:!text-7xl !text-5xl text-white uppercase !mb-7">
          Train Strong, <br />
          <span className='!w-5/12 md:w-full'>Compete Stronger</span>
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
