import React from 'react';

const DemoBanner: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 w-full z-[60] bg-[#E8E4D9] text-bear-brown h-10 flex items-center justify-center shadow-sm border-b border-bear-brown/10 px-2">
      <p className="font-serif text-[10px] md:text-xs tracking-[0.1em] md:tracking-[0.2em] uppercase font-semibold text-center truncate w-full">
        Demo Version — Created for Coffee Bear Silverton — Available after purchase
      </p>
    </div>
  );
};

export default DemoBanner;