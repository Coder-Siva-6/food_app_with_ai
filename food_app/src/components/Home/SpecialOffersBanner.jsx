import React from 'react';

const SpecialOffersBanner = React.memo(() => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative w-full rounded-[40px] overflow-hidden bg-orange-700 p-12 md:p-24 flex flex-col md:flex-row items-center gap-12">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
          </div>
          
          <div className="relative z-10 w-full md:w-3/5 text-center md:text-left">
            <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block">Limited Time Offer</span>
            <h2 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Get 50% OFF on Your First Order!</h2>
            <p className="text-white/80 text-lg mb-6">
              Use code: <span className="font-bold border-2 border-dashed border-white/50 px-4 py-2 rounded-lg ml-2">LUMIERE50</span>
            </p>
            <button className="bg-white text-orange-700 px-12 py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-xl">
              Claim Now
            </button>
          </div>
          
          <div className="relative z-10 w-full md:w-2/5 flex justify-center">
            <img 
              alt="Mediterranean appetizers platter" 
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-8 border-white/20 shadow-2xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSGENR4gB1USih4Ro7jtlNY_4-l49F3Uog7OW1pBbjbpcVbdSRzKvOI77qm8V3KvjfeQDLbJ6QHCcI3HrhurOgulQm5N6uvb3o962SU8qdJBhDOxvMn-m9Z9KC2bxkyOBuPurNw1A-J9AOWry9HB9f0nEWXhZqggFxq7ouie5p1_LPdm7RXd_mMRpLVtmfyL3xoumAcA6nIrg9yeu-T8RxfQOTR0xHdZnxJDu87vnCcEn_EseLATg"
            />
          </div>
        </div>
      </div>
    </section>
  );
});

export default SpecialOffersBanner;
