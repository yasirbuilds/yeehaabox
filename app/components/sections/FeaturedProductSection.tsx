import {Image} from '@shopify/hydrogen';
import {useState, useEffect} from 'react';

const DummyData = [
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
  {
    image: '/Images/Dummy_Product.png',
    name: 'Boxing gloves',
    price: '$129.00',
  },
];

const FeaturedProductSection = () => {
  const [Marquee, setMarquee] = useState<any>(null);

  useEffect(() => {
    import('react-fast-marquee').then((mod) => {
      setMarquee(() => mod.default);
    });
  }, []);

  return (
    <section className="bg-[url('/Images/Featured_Product_Bg.webp')] bg-cover bg-center bg-no-repeat min-h-screen text-white py-12">
      <h2 className="md:text-[42px] text-4xl uppercase text-center !mb-8">
        Featured products
      </h2>

      <div className="grid md:grid-cols-3 grid-cols-2 gap-5 md:w-8/12 w-11/12 mx-auto">
        {DummyData.map((item, index) => (
          <div key={index} className="">
            <div className="h-full flex flex-col">
              <div className="md:p-8 p-5 bg-white flex-1 flex items-center">
                <Image
                  src={item.image}
                  alt={item.name}
                  className="object-cover w-full h-auto max-h-[370px]"
                />
              </div>
              <div className="mt-2.5">
                <h4 className="md:text-xl text-lg font-semibold mb-1 uppercase">
                  {item.name}
                </h4>
                <p className="!mb-3">{item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {Marquee ? (
        <Marquee autoFill speed={50}>
          <div className="flex items-center mx-4">
            <h2 className="md:text-[140px] text-[60px] uppercase">YeehaBox</h2>
            <Image
              src="/Images/Dot_Img.svg"
              alt=""
              width={18}
              height={18}
              className="mx-8"
            />
            <h2 className="md:text-[140px] text-[60px] uppercase">YeehaBox</h2>
            <Image
              src="/Images/Dot_Img.svg"
              alt=""
              width={16}
              height={16}
              className="mx-8"
            />
            <h2 className="md:text-[140px] text-[60px] uppercase">YeehaBox</h2>
            <Image
              src="/Images/Dot_Img.svg"
              alt=""
              width={16}
              height={16}
              className="mx-8"
            />
          </div>
        </Marquee>
      ) : (
        <div className="mt-12 h-[140px] flex items-center">
          <div className="flex items-center mx-4">
            <h2 className="md:text-[140px] text-[60px] uppercase">YeehaBox</h2>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedProductSection;
