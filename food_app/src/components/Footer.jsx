import React from 'react';

const Footer = React.memo(() => {
  return (
    <footer className="bg-gray-50 mt-12">
      <div className="w-full px-6 py-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
        <div className="space-y-2">
          <div className="text-xl font-bold text-gray-900">LUMIÈRE EATS</div>
          <p className="text-base text-gray-600 max-w-xs">Premium gourmet delivery right to your doorstep.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <a className="text-base text-gray-600 hover:text-orange-600 transition-colors" href="#">Privacy Policy</a>
          <a className="text-base text-gray-600 hover:text-orange-600 transition-colors" href="#">Terms of Service</a>
          <a className="text-base text-gray-600 hover:text-orange-600 transition-colors" href="#">Delivery Areas</a>
          <a className="text-base text-gray-600 hover:text-orange-600 transition-colors" href="#">Help Center</a>
        </div>
        <div className="text-gray-600 text-base">
          © 2024 Lumière Eats. All rights reserved.
        </div>
      </div>
    </footer>
  );
});

export default Footer;
