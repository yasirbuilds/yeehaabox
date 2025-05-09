import {useEffect, useState} from 'react';
import {Image} from '@shopify/hydrogen';

export function DiscountCode() {
  const [showModal, setShowModal] = useState(false);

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

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative flex flex-col md:flex-row md:w-[90%] w-[95%] h-[70vh] max-w-3xl rounded-lg overflow-hidden">
        <div className="md:w-1/2 w-full h-[50%] md:h-full">
          <Image
            src="/Images/Category_Dummy_Img.png"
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
          <p className="text-white text-lg">
            Get 15% off on your first purchase by using code{' '}
            <span className="font-bold">YEEHAA15</span>. Start
            shopping now and enjoy exclusive savings!
          </p>
        </div>
      </div>
    </div>
  );
}
