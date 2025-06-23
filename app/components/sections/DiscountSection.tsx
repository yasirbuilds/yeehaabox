import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';

const DiscountSection = () => {
  return (
    <section className="pt-12 pb-20 px-4 md:px-16 flex flex-col md:flex-row justify-between gap-6">
      <div className="md:w-1/2 w-full flex flex-col justify-between bg-[url('/Images/Dis_1.png')] bg-cover bg-cente bg-no-repeat md:h-[500px] h-[250px]">
        <div className="h-full flex flex-col md:justify-center justify-end mb-6 md:mb-0 md:ml-16 ml-4">
          <h2 className="md:text-[44px] text-4xl uppercase text-white  !mb-3 leading-[47px]">
            Enjoy 15% off <br /> your first order
          </h2>
          <Link to="/collections" className='w-fit'>
            <button className="uppercase bg-[#FD6E0E] text-white md:py-3 p-2 md:w-[180px] w-[160px] cursor-pointer">
              Find out more
            </button>
          </Link>
        </div>
      </div>
      <div className="md:w-1/2 w-full md:h-[500px] h-[250px]">
        <Image
          src="/Images/Dis_4.jpg"
          alt=""
          width={500}
          height={500}
          className="h-full w-full object-cover object-bottom"
        />
      </div>
    </section>
  );
};

export default DiscountSection;
