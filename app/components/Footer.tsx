import {FOOTER} from 'utils/data/footer';
import {Image} from '@shopify/hydrogen';
import {Link} from '@remix-run/react';
import {useState} from 'react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    if (!isChecked) {
      setMessage('Please agree to the Privacy Policy');
      setMessageType('error');
      return;
    }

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
        throw new Error(data.message || 'Something went wrong');
      }

      setMessage(data.message || 'Thank you for subscribing!');
      setMessageType('success');
      setEmail('');
      setIsChecked(false);
    } catch (error) {
      console.error('Error:', error);
      setMessage(error.message || 'Something went wrong. Please try again later.');
      setMessageType('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0C0E12] text-white md:mx-12 mx-4 md:mb-6 mb-4 rounded-2xl">
     
      <div className="flex flex-col md:flex-row justify-between md:px-12 px-4 py-4 md:py-12">
         <div className="flex flex-col md:flex-row gap-4">
           <div className="md:w-[300px] mt-7 md:mt-0 w-10/12 mx-auto">
          <h3 className="font-semibold md:text-xl text-lg !mb-5">
            Newsletter
          </h3>
          <div className=" w-10/12">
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
              className="bg-[#F5A759] py-2 px-6 rounded-full font-semibold text-black/80 cursor-pointer disabled:opacity-50"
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
        <div className="md:w-[250px] flex flex-col items-center md:items-start">
          <h3 className="font-semibold md:text-xl text-lg !mb-5">
            Product
          </h3>
           <div className="grid grid-cols-2 gap-5">
            {FOOTER.productCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#FDFAF7]/80">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
         </div>
         <div className="flex flex-col md:flex-row gap-4">
           <div className="md:w-[200px] hidden md:block">
          <h3 className="font-semibold text-xl !mb-5 text-[#FDFAF7]">Connect</h3>
          <div className="grid grid-cols-2 gap-4">
            {FOOTER.socialCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#FDFAF7]/80">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
         <div className="md:w-[200px] md:ml-16 hidden md:block">
          <h3 className="font-semibold text-xl !mb-5">Quick Links</h3>
          <div className="grid grid-cols-2 gap-4">
            {FOOTER.linksCol.map((item, index) => (
              <Link to={item.url} key={index} className='w-fit'>
                <p className="text-[#FDFAF7]/80">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
         </div>
        {/*  */}
        <div className="flex justify-between md:hidden w-8/12 mx-auto mt-7">
         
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
        </div>
        {/*  */}

       
      </div>
      <div className="flex justify-center gap-2 md:py-6 py-4 border-t border-[#3A3A3A] text-sm md:text-base text-center">
        <p>Yeehaa Box</p>
        <p className="text-[#A5A19F]"> © 2025. All rights reserved.</p>
      </div>
    </footer>
  );
}
