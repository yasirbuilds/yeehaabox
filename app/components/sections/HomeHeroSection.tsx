import {Link} from '@remix-run/react';

const HomeHeroSection = () => {
  return (
    <section className="md:bg-[url('/Images/Home_Hero_Img.webp')] bg-[url('/Images/Hero_Img_Mb.png')] bg-cover bg-center bg-no-repeat md:h-screen h-[80vh]">
      <div className="flex flex-col justify-end h-full md:pl-16 pl-4 pb-12">
        <h1 className="md:!text-7xl !text-5xl text-white uppercase !mb-7">
          Train Strong, <br />
          <span className='!w-5/12 md:w-full'>Compete Stronger</span>
        </h1>
        <Link to="/collections" className="inline-block">
          <button className="uppercase bg-[#FD6E0E] text-white py-3 md:w-[200px] w-[160px] cursor-pointer">
            Explore Now
          </button>
        </Link>
      </div>
    </section>
  );
};

export default HomeHeroSection;
