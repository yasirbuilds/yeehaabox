import {Link} from '@remix-run/react';
import {Image} from '@shopify/hydrogen';
import {Key, Mail, MessageSquareMore, SendHorizontal, User} from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="py-12 mx-4 md:mx-12">
      <div className="flex gap-12">
        <div className="md:w-[55%]">
          <h2 className="md:text-6xl">
            Style Your Space with Exclusive Member Perks
          </h2>
          <p className="md:text-xl md:w-10/12 !py-5">
            Reserve your stay in just a few steps and look forward to relaxing
            moments in refined surroundings.
          </p>
          <div className="flex gap-6 mt-5">
            <Link to="/" className="inline-block w-fit">
              <Image
                src="/image/Facebook.svg"
                width={24}
                height={24}
                alt="Contact Us"
              />
            </Link>
            <Link to="/" className="inline-block w-fit">
              <Image
                src="/image/Instagram.svg"
                width={24}
                height={24}
                alt="Contact Us"
              />
            </Link>
            <Link to="/" className="inline-block w-fit">
              <Image
                src="/image/X.svg"
                width={24}
                height={24}
                alt="Contact Us"
              />
            </Link>
            <Link to="/" className="inline-block w-fit">
              <Image
                src="/image/LinkedIn.svg"
                width={24}
                height={24}
                alt="Contact Us"
              />
            </Link>
          </div>
        </div>
        <div className="md:w-[45%]">
          <div className="bg-[#F1F1F1] flex justify-between items-center py-4 px-6 rounded-lg md:w-11/12 mx-auto">
            <input
              type="text"
              placeholder="Name"
              className="outline-none w-11/12"
            />
            <User className="w-5 h-5 opacity-50" />
          </div>
          <div className="bg-[#F1F1F1] flex justify-between items-center py-4 px-6 rounded-lg md:w-11/12 mx-auto my-6">
            <input
              type="email"
              placeholder="Email Address"
              className="outline-none w-11/12"
            />
            <Mail className="w-5 h-5 opacity-50" />
          </div>
          <div className="bg-[#F1F1F1] flex justify-between py-4 px-6 rounded-lg md:w-11/12 mx-auto mb-6">
            <textarea
              placeholder="Message"
              className="outline-none w-11/12 resize-none h-32"
            />
            <Key className="w-5 h-5 opacity-50" />
          </div>
          <div className='md:w-11/12 mx-auto'>
          <button className="bg-[#F5A759] w-full py-3 cursor-pointer rounded-full font-semibold text-black/80">
            Send Message
          </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
