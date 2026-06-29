import React from 'react';
import { useNavigationStore } from '../store/navigationStore';

const AboutDrawer = () => {
  const isAboutDrawerOpen = useNavigationStore((state) => state.isAboutDrawerOpen);
  const closeAboutDrawer = useNavigationStore((state) => state.closeAboutDrawer);

  return (
    <>
      {/* Backdrop */}
      {isAboutDrawerOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity"
          onClick={closeAboutDrawer}
        />
      )}

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 bg-gray-900 text-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isAboutDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex justify-between items-center border-b border-gray-800">
          <h2 className="text-2xl font-black text-orange-500 tracking-tighter">LUMIÈRE EATS</h2>
          <button 
            onClick={closeAboutDrawer}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        <div className="p-6 flex-grow flex flex-col gap-8">
          <div>
            <h3 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">About Us</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Lumière Eats redefines the art of food delivery with premium ingredients and unparalleled service. Experience gourmet dining from the comfort of your home.
            </p>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">Our Chefs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">Sustainability</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">Delivery Areas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">Help Center</a></li>
            </ul>
          </div>

          <div className="mt-auto">
            <h3 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all">
                <span className="material-symbols-outlined">public</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all">
                <span className="material-symbols-outlined">photo_camera</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all">
                <span className="material-symbols-outlined">alternate_email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutDrawer;
