import React from 'react';
import Header from './Header';
import Footer from './Footer';
import CartFab from './CartFab';
import AboutDrawer from './AboutDrawer';

const Layout = ({ children }) => {
  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen flex flex-col pt-20">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <CartFab />
      <AboutDrawer />
    </div>
  );
};

export default Layout;
