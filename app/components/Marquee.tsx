import React from 'react';

export const Marquee: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <div className="w-full text-white overflow-hidden bg-[#FD6E0E]">
      <div className="relative overflow-hidden py-4">
        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {children}
          {children}
          {children}
        </div>
      </div>
    </div>
  );
};
