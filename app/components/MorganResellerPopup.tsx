import { Image } from "@shopify/hydrogen";

export const MorganResellerPopup = ({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) => {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40">
      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-w-lg w-full mx-4 animate-slide-in-left">
        {/* Accent bar */}
        <div className="h-2 w-full bg-[#F5A759]" />
        {/* Image */}
        <div className="w-full h-[180px] md:h-[260px] relative">
          <Image
            src="/image/Shop_Hero_.webp"
            alt="Morgan Sports Reseller"
            width={600}
            height={260}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/80 rounded-full p-2 text-[#F5A759] hover:bg-[#F5A759] hover:text-white transition"
            aria-label="Close"
          >
            <svg
              width="24"
              height="24"
              stroke="currentColor"
              fill="none"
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
        </div>
        {/* Content */}
        <div className="p-6 flex flex-col items-center text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#F5A759] !mb-3 tracking-wide">
            Authorised Premium Brands Reseller
          </h2>
          <p className="text-lg font-semibold text-gray-800 !mb-3">
            <span className="bg-[#F5A759] text-white px-3 py-1 rounded-full font-semibold">
              Up to 15% Off Sitewide
            </span>
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Shop with confidence and get exclusive deals on furniture, fitness, and pet gear!
          </p>
        </div>
      </div>
    </div>
  );
};
    