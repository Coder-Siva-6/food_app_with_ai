import React from 'react';

const NewsletterSignupSection = React.memo(() => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gray-900 rounded-[40px] p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="w-full md:w-1/2">
            <h2 className="text-white text-2xl font-bold mb-2">Join the Inner Circle</h2>
            <p className="text-white/60">Subscribe to get exclusive discounts, new menu alerts, and culinary tips.</p>
          </div>
          
          <form className="w-full md:w-2/5 flex flex-col sm:flex-row gap-4">
            <input 
              className="flex-1 bg-white/10 border-none rounded-full px-6 py-3 text-white placeholder:text-white/40 focus:ring-2 focus:ring-orange-600 outline-none" 
              placeholder="Enter your email" 
              type="email" 
              required
            />
            <button 
              className="bg-orange-600 text-white px-6 py-3 rounded-full font-bold hover:scale-[0.98] transition-transform" 
              type="submit"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
});

export default NewsletterSignupSection;
