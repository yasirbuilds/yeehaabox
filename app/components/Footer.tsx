import {FOOTER} from 'utils/data/footer';
import {Image} from '@shopify/hydrogen';
import {Link} from '@remix-run/react';

export function Footer() {
  return (
    <footer className="bg-[url('/Images/Footer_BG_.png')] bg-cover bg-center bg-no-repeat text-white">
      <div className="flex justify-center items-center mt-12">
        <div className="flex flex-col md:flex-row justify-between md:items-center md:w-9/12 mx-auto gap-5">
          {FOOTER.qualities.map((item, index) => (
            <div
              key={index}
              className={`flex gap-4 ${index === 1 ? 'md:border-l-2 md:border-r-2 md:border-[#F7F7F7] md:px-10' : ''} ${index === 2 ? 'md:border-r-2 md:border-[#F7F7F7] md:pr-10' : ''}`}
            >
              <div>
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={35}
                  height={35}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold uppercase">
                  {item.title}
                </h3>
                <p className="text-white/80">{item.shortDesc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between md:mt-28 mt-10 md:w-9/12 mx-auto">
        <div className="md:flex-1 flex flex-col items-center md:items-start">
          <h3 className="font-semibold md:text-xl text-lg uppercase !mb-6">
            Office
          </h3>
          {/* <p className="text-[#CCCBC9] !mb-1">{FOOTER.officeCol.addressOne}</p> */}
          <p className="text-[#CCCBC9] md:w-8/12 w-1/2 text-center md:text-start">
            {FOOTER.officeCol.addressTwo}
          </p>
          <a
            href={`mailto:${FOOTER.officeCol.mail}`}
            className="!text-[#CCCBC9] !mt-3 !mb-5"
          >
            {FOOTER.officeCol.mail}
          </a>
          <a
            href={`tel:${FOOTER.officeCol.phone}`}
            className="!text-[#CCCBC9] font-semibold"
          >
            {FOOTER.officeCol.phone}
          </a>
        </div>
        <div className="md:flex-1 hidden md:block">
          <h3 className="font-semibold text-xl uppercase !mb-6">Links</h3>
          <div className="flex flex-col gap-4">
            {FOOTER.linksCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#F7F7F7]">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="md:flex-1 hidden md:block">
          <h3 className="font-semibold text-xl uppercase !mb-6">Socials</h3>
          <div className="flex flex-col gap-4">
            {FOOTER.socialCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#F7F7F7]">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>

        {/*  */}
        <div className="flex justify-between md:hidden w-8/12 mx-auto mt-7">
          <div className="md:flex-1">
            <h3 className="font-semibold text-lg uppercase !mb-6">Links</h3>
            <div className="flex flex-col gap-4">
              {FOOTER.linksCol.map((item, index) => (
                <Link to={item.url} key={index} className='w-fit'>
                  <p className="text-[#F7F7F7]">{item.title}</p>
                </Link>
              ))}
            </div>
          </div>
          <div className="md:flex-1">
            <h3 className="font-semibold text-lg uppercase !mb-6">Socials</h3>
            <div className="flex flex-col gap-4">
              {FOOTER.socialCol.map((item, index) => (
                <Link to={item.url} key={index} className='w-fit'>
                  <p className="text-[#F7F7F7]">{item.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/*  */}

        <div className="md:flex-1 mt-7 md:mt-0 w-10/12 mx-auto md:w-full">
          <h3 className="font-semibold md:text-xl text-lg uppercase !mb-6">
            Newsletter
          </h3>
          <div className="flex justify-between items-center border-b border-[#525252]">
            <div className="flex">
              <Image
                src="/Images/Mail.svg"
                alt="Mail Icon"
                width={21}
                height={21}
              />
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="placeholder-[#CCCBC9] outline-none"
              />
            </div>
            <div className="w-[50px] h-[50px]">
              <Image
                src="/Images/Arrow_Right.svg"
                alt="Mail Icon"
                width={50}
                height={50}
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="flex gap-2 mt-5">
            <input type="checkbox" className="" />
            <p className="text-[#A5A19F]">I agree to the </p>
            <Link to="/">
              <p className="border-b border-white  text-white">
                Privacy Policy
              </p>
            </Link>
          </div>
        </div>
      </div>
      <div className="md:mt-24 mt-10 md:w-9/12 mx-auto flex justify-center md:justify-start gap-2 md:py-8 py-4 border-t border-[#3A3A3A] text-sm md:text-base">
        <p>Yeehaa Box</p>
        <p className="text-[#A5A19F]"> © 2025. All rights reserved.</p>
      </div>
    </footer>
  );
}
