import {Image} from '@shopify/hydrogen';

const ContactFormSection = () => {
  return (
    <section className="md:py-16 py-8 px-4 md:px-16">
      <div className="flex flex-col md:flex-row justify-center items-center md:gap-10 gap-6">
        <div className="md:w-[60%] w-full">
          <h3 className="md:text-3xl text-2xl uppercase">
            Have a Cool Project?
          </h3>
          <h2 className="md:text-[44px] text-[40px] !-mt-1.5 uppercase text-[#FD6E0E] oswald-bold font-bold">
            Get in touch!
          </h2>

          <div className="w-full md:h-[500px] h-[320px] md:mt-16 mt-6">
            <Image
              src="/Images/Contact_Sec.jpg"
              alt=""
              height={500}
              width={500}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:w-[40%] bg-[#f4f4f4] md:py-16 py-8 md:px-8 px-4">
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/User.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="text"
              placeholder="Name"
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686]"
            />
          </div>
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Phone.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="number"
              placeholder="Phone"
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686]"
            />
          </div>
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Mail_Light.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="text"
              placeholder="Email Address"
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686]"
            />
          </div>
          <div className="flex items-center gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Info.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <input
              type="text"
              placeholder="Subject"
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686]"
            />
          </div>
          <div className="flex gap-3 border-b border-[#C6C6C6] pb-2 mb-8">
            <Image
              src="/Images/Pen.svg"
              alt=""
              height={32}
              width={32}
              className="w-8 h-8"
            />
            <textarea
              placeholder="How can we help you? Feel free to get in touch!"
              className="outline-none w-full md:text-base text-sm placeholder-[#8B8686] border-none resize-none"
              rows={3}
            />
          </div>
          <div className="flex gap-2 mt-5 md:text-base text-sm">
            <input type="checkbox" className="" />
            <p className="text-[#A5A19F]">
              I agree that my submitted data is being
              <span className="underline"> collected and stored</span>
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 mt-10 uppercase bg-[#FD6E0E] text-white md:py-3 py-2 text-sm md:text-base md:w-[180px] w-[160px] cursor-pointer">
            <Image
              src="/Images/Send.svg"
              alt=""
              height={20}
              width={20}
              className="w-5 h-5"
            />
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
