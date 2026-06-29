import React, { useState } from 'react';
import { useNavigationStore } from '../store/navigationStore';
import { useCartStore } from '../store/cartStore';
import api from '../api';

const OrderSummaryPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, totalAmount } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const navigate = useNavigationStore((state) => state.navigate);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    
    setLoading(true);
    try {
      const items = cart.map(item => ({
        foodId: item.id,
        quantity: item.quantity,
        price: item.price
      }));
      
      await api.post('/orders', { items, totalAmount });
      clearCart();
      setOrderSuccess(true);
      setTimeout(() => {
        navigate('home');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 flex-grow">
      <div className="mb-8">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-2">Checkout</h1>
        <p className="text-gray-600">Review your order and finalize your gourmet experience.</p>
      </div>

      {orderSuccess && (
        <div className="mb-8 p-8 bg-green-50 text-green-800 rounded-2xl flex flex-col items-center justify-center border border-green-100">
          <span className="material-symbols-outlined text-6xl text-green-500 mb-4">check_circle</span>
          <h2 className="text-2xl font-bold mb-2">Order Placed Successfully!</h2>
          <p>Redirecting you to the home page...</p>
        </div>
      )}

      {error && !orderSuccess && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium">
          {error}
        </div>
      )}

      {cart.length === 0 && !orderSuccess ? (
        <div className="text-center py-20">
          <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">shopping_cart</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <button 
            onClick={() => navigate('menu')}
            className="bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-orange-700 transition-colors"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Ordered Items */}
          <div className="lg:col-span-8 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="bg-white border border-gray-100 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-gray-50">
                  <img alt={item.title} className="w-full h-full object-cover" src={item.image} />
                </div>
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-1 mb-4">{item.description}</p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-1">
                      <button 
                        onClick={() => {
                          if (item.quantity > 1) {
                            updateQuantity(item.id, item.quantity - 1);
                          } else {
                            removeFromCart(item.id);
                          }
                        }}
                        className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-white rounded-full transition-colors"
                      >
                        <span className="material-symbols-outlined">remove</span>
                      </button>
                      <span className="font-semibold text-gray-900 px-4">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-orange-600 hover:bg-white rounded-full transition-colors"
                      >
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                    <span className="text-xl font-bold text-orange-600">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-gray-100 rounded-xl p-6 sticky top-24 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-gray-600">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-semibold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="text-gray-900 font-semibold">$4.99</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                  <span>Estimated Taxes</span>
                  <span className="text-gray-900 font-semibold">${(totalAmount * 0.08).toFixed(2)}</span>
                </div>
                
                <div className="h-px bg-gray-200 my-4"></div>
                
                <div className="flex justify-between items-center text-xl">
                  <span className="text-gray-900 font-bold">Total</span>
                  <span className="text-orange-600 font-extrabold">
                    ${(totalAmount + 4.99 + totalAmount * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="material-symbols-outlined text-orange-600">local_shipping</span>
                    <span className="font-semibold text-gray-900">Delivery to Home</span>
                  </div>
                  <p className="text-sm text-gray-600">123 Culinary Heights, Suite 402, Gastronomy District</p>
                </div>
                
                <button 
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{loading ? 'Processing...' : 'Place Order'}</span>
                  {!loading && <span className="material-symbols-outlined">arrow_forward</span>}
                </button>
                <p className="text-center text-xs text-gray-500 mt-4">Secure payment via Stripe & Lumière Pay</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default OrderSummaryPage;
