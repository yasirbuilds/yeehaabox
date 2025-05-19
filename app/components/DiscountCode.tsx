import {useEffect, useState} from 'react';
import {Image} from '@shopify/hydrogen';

export function DiscountCode() {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  useEffect(() => {
    const hasSeenModal = localStorage.getItem('hasSeenDiscountModal');
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setShowModal(true);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setShowModal(false);
    localStorage.setItem('hasSeenDiscountModal', 'true');
  };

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
        throw new Error(data.message || 'Something went wrong');
      }

      setMessage('Thank you for subscribing!');
      setMessageType('success');
      setEmail('');
      // Store modal state in localStorage on successful submission
      localStorage.setItem('hasSeenDiscountModal', 'true');
      // Close modal after successful submission
      setTimeout(() => {
        setShowModal(false);
      }, 2000);
    } catch (error) {
      console.error('Error:', error);
      setMessage(error.message || 'Something went wrong. Please try again later.');
      setMessageType('error');
    } finally {
      setSubmitting(false);
    }
  };

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative flex flex-col md:flex-row md:w-[90%] w-[95%] h-[70vh] max-w-3xl rounded-lg overflow-hidden">
        <div className="md:w-1/2 w-full h-[50%] md:h-full">
          <Image
            src="/Images/Home_Hero_Img.webp"
            alt="Discount Offer"
            className="w-full h-full object-cover"
            width={400}
            height={400}
          />
        </div>
        <div className="md:w-1/2 w-full h-[50%] md:h-full md:p-8 p-4 flex flex-col justify-center bg-[#FD6E0E]">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <h2 className="text-4xl font-bold !mb-7 text-white">
            15% Discount for New Buyers
          </h2>
          <p className="text-white text-lg mb-6">
            Subscribe to our newsletter to receive your exclusive 15% off code.{' '}
            <span className="font-bold">Join now</span> and unlock special offers!
          </p>
          <div className="w-full mt-5">
            <div className="flex justify-between items-center border-b border-white">
              <div className="flex flex-1">
                <Image
                  src="/Images/Mail.svg"
                  alt="Mail Icon"
                  width={21}
                  height={21}
                />
                <input
                  type="email"
                  placeholder="Enter Your Email Address"
                  className="placeholder-white/80 outline-none bg-transparent w-full px-2 text-white"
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
                className="w-[50px] h-[50px] cursor-pointer disabled:opacity-50"
              >
                <Image
                  src="/Images/Arrow_Right.svg"
                  alt="Submit"
                  width={50}
                  height={50}
                  className="w-full h-full"
                />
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
      </div>
    </div>
  );
}
