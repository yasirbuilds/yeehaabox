import {Link} from '@remix-run/react';

const CollectionSection = () => {
  return (
    <section className="py-12 mx-4 md:mx-12 text-white">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2 md:h-[760px] h-[400px]">
          <div className="h-full bg-[url('/image/Col_Img_1.svg')] bg-cover bg-center rounded-2xl">
            <div className="h-full flex flex-col justify-end md:px-8 px-4 pb-10">
              <h4 className="md:text-xl text-lg mb-2">Comfort Meets Elegance</h4>
              <div className="flex flex-col md:flex-row gap-4 justify-between md:items-center">
                <h2 className="md:text-4xl text-2xl">Home Furnishings</h2>
                <Link to="/categories/furniture" className="inline-block w-fit">
                  <button className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80">
                    See Collection
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 md:h-[730px] h-[600px] space-y-8">
          <div className="h-1/2 bg-[url('/image/fitness_cat.jpg')] bg-cover bg-center rounded-2xl relative">
          <div className='absolute inset-0 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/80 z-0 rounded-2xl' />
            <div className="h-full flex flex-col justify-end md:px-8 px-4 pb-10 relative z-10">
              <h4 className="md:text-xl text-lg mb-2">Gear Up for Greatness</h4>
              <div className="flex flex-col md:flex-row gap-4 justify-between md:items-center">
                <h2 className="md:text-4xl text-2xl">Fitness Equipment</h2>
                <Link to="/categories/fitness" className="inline-block w-fit">
                  <button className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80">
                    See Collection
                  </button>
                </Link>
              </div>
            </div>
          </div>
          <div className="h-1/2 bg-[url('/image/pet_cat.jpg')] bg-cover bg-center rounded-2xl relative">
          <div className='absolute inset-0 bg-gradient-to-b from-[#0C0E12]/0 to-[#0C0E12]/70 z-0 rounded-2xl' />
            <div className="h-full flex flex-col justify-end md:px-8 px-4 pb-10 relative z-10">
              <h4 className="md:text-xl text-lg mb-2">Pamper Your Pets</h4>
              <div className="flex flex-col md:flex-row gap-4 justify-between md:items-center">
                <h2 className="md:text-4xl text-2xl">Pet Supplies</h2>
                <Link to="/categories/pets" className="inline-block w-fit">
                  <button className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80">
                    See Collection
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
