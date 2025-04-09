import {Image} from '@shopify/hydrogen';

const DummyData = [
  {image: '/Images/Category_Dummy_Img.png', title: 'Equipment'},
  {image: '/Images/Category_Dummy_Img.png', title: 'Equipment'},
  {image: '/Images/Category_Dummy_Img.png', title: 'Equipment'},
  {image: '/Images/Category_Dummy_Img.png', title: 'Equipment'},
];

const FeaturedCategoriesSection = () => {
  return (
    <section className="py-12 px-4 md:px-16">
      <div className="flex md:justify-between justify-center items-center">
        <h2 className="md:text-[42px] text-4xl uppercase">Featured categories</h2>
        <div className="md:flex items-center gap-2 hidden">
          <h3 className="md:text-lg uppercase">Explore Collections</h3>
          <Image
            src="/Images/Right_Arrow_Black.svg"
            alt="Right_Arrow"
            width={19}
            height={20}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 md:gap-5 gap-3 mt-7">
        {DummyData.map((item, index) => (
          <div
            key={index}
            className="md:h-[370px] h-[160px] flex items-end md:p-6 p-3 bg-cover bg-center text-white"
            style={{backgroundImage: `url(${item.image})`}}
          >
            <h3 className="md:text-2xl text-lg uppercase">{item.title}</h3>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center gap-2 md:hidden mt-6">
          <h3 className="md:text-lg uppercase">Explore Collections</h3>
          <Image
            src="/Images/Right_Arrow_Black.svg"
            alt="Right_Arrow"
            width={19}
            height={20}
          />
        </div>
    </section>
  );
};

export default FeaturedCategoriesSection;
