import React from 'react';

const HeroSection = React.memo(() => {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 flex flex-col gap-6 z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
            Deliciousness <span className="text-orange-600">Delivered</span> to Your Doorstep
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            Experience the art of culinary excellence from the comfort of your home. Premium quality, curated menus, and lightning-fast delivery.
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            <button className="bg-orange-600 text-white px-12 py-3 rounded-full text-sm font-semibold hover:scale-[0.98] transition-all shadow-lg shadow-orange-600/20">
              Order Now
            </button>
            <button className="border border-gray-300 text-gray-900 px-12 py-3 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all">
              View Menu
            </button>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 relative group">
          <div className="absolute -inset-4 bg-orange-500/5 blur-3xl rounded-full"></div>
          <img 
            alt="Hero food illustration"
            className="relative rounded-3xl w-full h-auto object-cover shadow-lg border border-gray-100 transform hover:-translate-y-2 transition-transform duration-500" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrUZhp2C8kH_FUBWbt6mT7f1mh3w5bEuB0J9AcMDWVoXKqHBRDiYf2022TCfDBRXAXbj1_jVYeky_9eMptSy-yhcKzrtDYGWoxlCMpGXUfYwBJoV29zPos4m_ZLX96r6VqlUedjnCvUjWydy99AsWs9Bx41M4KawEkspdGF3p0duC2Z-GQ2f6q-5IoN-HE19OXdu2Qhd4kBz2BnfwCI6TVCC_2-r8Q7W8KRmDgnA1eKdsO-6wBPWU"
          />
          
          {/* Floating Stats */}
          <div className="absolute -bottom-6 -left-6 bg-white/70 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/20 hidden lg:block">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-600" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
              <div>
                <p className="font-bold text-gray-900">4.9/5 Rating</p>
                <p className="text-xs text-gray-600">Over 10k happy foodies</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HeroSection;
