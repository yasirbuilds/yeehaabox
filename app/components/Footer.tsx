import {FOOTER} from 'utils/data/footer';
import {Link} from '@remix-run/react';
import {useState} from 'react';
import {Image} from '@shopify/hydrogen';

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address');
      setMessageType('error');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error((data as any).message || 'Something went wrong');
      }

      setMessage((data as any).message || 'Thank you for subscribing!');
      setMessageType('success');
      setEmail('');
    } catch (error) {
      console.error('Error:', error);
      setMessage((error as any).message || 'Something went wrong. Please try again later.');
      setMessageType('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="footer" className="bg-[#0C0E12] text-white md:mx-12 mx-4 md:mb-6 mb-4 rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-8 md:px-12 px-4 py-8">
        {/* Logo and Office Info */}
        <div className="md:col-span-2 flex flex-col items-center md:items-start">
          <div className="flex-shrink-0">
            <Link to="/">
              <Image
                src="/image/logo.svg"
                alt="Yeehaa Box Logo"
                width={150}
                height={80}
                className="h-28 w-auto"
              />
            </Link>
          </div>
          <div className="text-center md:text-left px-4 md:px-0 !mt-4 text-sm">
            {/* <p className="text-[#FDFAF7]/80 md:w-11/12">{FOOTER.officeCol.addressTwo}</p> */}
            <p className="text-[#FDFAF7]/80 !mt-2"><a href={`mailto:${FOOTER.officeCol.mail}`} className="!text-[#FDFAF7]/80 hover:text-[#FDFAF7]">{FOOTER.officeCol.mail}</a></p>
            <p className="!text-[#FDFAF7]/80 !py-2"><a href={`tel:${FOOTER.officeCol.phone}`} className="!text-[#FDFAF7]/80 hover:text-[#FDFAF7]">{FOOTER.officeCol.phone}</a></p>
            <p className="text-[#FDFAF7]/80 mt-2">{FOOTER.officeCol.abn}</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col md:mt-8">
          <h3 className="font-semibold md:text-xl text-lg !mb-5">Quick Links</h3>
          <div className="grid grid-cols-1 gap-4">
            {FOOTER.linksCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#FDFAF7]/80">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="flex flex-col md:mt-8">
          <h3 className="font-semibold md:text-xl text-lg !mb-5">Products</h3>
          <div className="grid grid-cols-1 gap-4">
            {FOOTER.productCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#FDFAF7]/80">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Connect (Socials) */}
        <div className="flex flex-col md:mt-8">
          <h3 className="font-semibold md:text-xl text-lg !mb-5">Connect</h3>
          <div className="grid grid-cols-1 gap-4">
            {FOOTER.socialCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#FDFAF7]/80">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-2 flex flex-col md:mt-8">
          <h3 className="font-semibold md:text-xl text-lg !mb-5">
            Newsletter
          </h3>
          <div className="w-full md:mt-6">
            <div className="flex flex-1 mb-5">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="placeholder-[#CCCBC9] outline-none bg-transparent border-b border-[#525252] w-full pb-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !submitting) {
                    handleSubmit();
                  }
                }}
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="bg-[#F5A759] py-2 px-6 w-full rounded-full font-semibold text-black/80 cursor-pointer disabled:opacity-50"
            >
              Sign Up
            </button>
          </div>
          {message && (
            <div
              className={`text-sm mt-2 ${
                messageType === 'error' ? 'text-red-300' : 'text-green-300'
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>

      {/* Policies Section */}
      <div className="border-t border-[#3A3A3A] md:px-12 px-4 py-6">
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
          {FOOTER.policiesCol.map((policy, index) => (
            <span key={policy.url} className="flex items-center">
              <Link
                to={policy.url}
                className="w-fit"
              >
                <p className="text-[#FDFAF7]/80 hover:text-[#FDFAF7] text-sm md:text-base transition-colors">
                  {policy.title}
                </p>
              </Link>
              {index < FOOTER.policiesCol.length - 1 && (
                <span className="md:block hidden mx-2 md:mx-3 text-[#A5A19F]">|</span>
              )}
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 md:py-6 py-4 border-t border-[#3A3A3A] text-sm md:text-base text-center">
        <p>Yeehaa Box</p>
        <p className="text-[#A5A19F]"> © 2025. All rights reserved.</p>
      </div>
    </footer>
  );
}
