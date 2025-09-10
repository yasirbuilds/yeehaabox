import {Link} from '@remix-run/react';

const CollectionSection = () => {
  return (
    <section className="py-12 mx-4 md:mx-12 text-white">
      <div className="flex gap-8">
        <div className="md:w-1/2 md:h-[760px]">
          <div className="h-full bg-[url('/image/Col_Img_1.svg')] bg-cover bg-center rounded-2xl">
            <div className="h-full flex flex-col justify-end px-8 pb-10">
              <h4 className="md:text-xl mb-2">Style Meets Comfort</h4>
              <div className="flex justify-between items-center">
                <h2 className="md:text-4xl">Living Room Looks</h2>
                <Link to="/" className="inline-block w-fit">
                  <button className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80">
                    See Collection
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 md:h-[730px] space-y-8">
          <div className="h-1/2 bg-[url('/image/Col_Img_2.svg')] bg-cover bg-center rounded-2xl">
            <div className="h-full flex flex-col justify-end px-8 pb-10">
              <h4 className="md:text-xl mb-2">Creative Comfort</h4>
              <div className="flex justify-between items-center">
                <h2 className="md:text-4xl">Work from Home</h2>
                <Link to="/" className="inline-block w-fit">
                  <button className="bg-[#F5A759] py-2 px-4 cursor-pointer rounded-full font-semibold text-black/80">
                    See Collection
                  </button>
                </Link>
              </div>
            </div>
          </div>
          <div className="h-1/2 bg-[url('/image/Col_Img_3.svg')] bg-cover bg-center rounded-2xl">
            <div className="h-full flex flex-col justify-end px-8 pb-10">
              <h4 className="md:text-xl mb-2">Create Your Calm</h4>
              <div className="flex justify-between items-center">
                <h2 className="md:text-4xl">Bedroom Bliss</h2>
                <Link to="/" className="inline-block w-fit">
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
