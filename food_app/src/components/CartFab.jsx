import React from 'react';
import { useCartStore } from '../store/cartStore';
import { useNavigationStore } from '../store/navigationStore';

const CartFab = React.memo(() => {
  const totalItems = useCartStore((state) => state.totalItems);
  const navigate = useNavigationStore((state) => state.navigate);

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button 
        onClick={() => navigate('orders')}
        className="bg-orange-600 text-white px-6 h-16 rounded-full shadow-2xl flex items-center justify-center gap-3 group hover:scale-105 transition-all relative cursor-pointer"
        title="View Cart"
      >
        <div className="relative">
          <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">
            shopping_bag
          </span>
          <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-orange-600 shadow-sm">
            {totalItems}
          </span>
        </div>
        <span className="font-bold text-lg whitespace-nowrap">View Cart</span>
      </button>
    </div>
  );
});

export default CartFab;
