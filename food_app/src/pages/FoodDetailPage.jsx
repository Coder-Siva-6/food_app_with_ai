import React, { useEffect, useState } from 'react';
import { useNavigationStore } from '../store/navigationStore';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import FoodCard from '../components/Home/FoodCard';
import api from '../api';

const FoodDetailPage = () => {
  const navigate = useNavigationStore((state) => state.navigate);
  const { food } = useNavigationStore((state) => state.params);
  const addToCart = useCartStore((state) => state.addToCart);
  const { user } = useAuthStore();
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    if (food) {
      api.get(`/foods?limit=4`).then(res => {
        // Filter out the current food
        setRecommended(res.data.filter(f => f._id !== food._id).slice(0, 4));
      }).catch(err => console.error(err));
    }
  }, [food]);

  if (!food) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-72px)]">
        <h2 className="text-2xl font-bold mb-4">Food not found</h2>
        <button onClick={() => navigate('home')} className="text-orange-600 hover:underline">Return Home</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!user) {
      navigate('login');
      return;
    }
    addToCart(food);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-[calc(100vh-72px)]">
      <button 
        onClick={() => navigate('home')}
        className="flex items-center gap-2 text-gray-500 hover:text-orange-600 transition-colors mb-8"
      >
        <span className="material-symbols-outlined">arrow_back</span>
        Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 mb-16">
        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50">
          <img src={food.image} alt={food.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col justify-center">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">{food.title}</h1>
          </div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm font-bold">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              {food.rating}
            </div>
            {food.orderCount > 10 && (
              <div className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                Popular Choice
              </div>
            )}
          </div>
          
          <span className="text-3xl font-extrabold text-orange-600 mb-6">${Number(food.price).toFixed(2)}</span>
          
          <p className="text-gray-600 text-lg leading-relaxed mb-8 border-t border-gray-100 pt-6">
            {food.description}
          </p>

          <button 
            onClick={handleAddToCart}
            className="w-full bg-orange-600 text-white rounded-xl py-4 font-extrabold text-lg shadow-lg hover:shadow-orange-600/30 hover:bg-orange-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            <span className="material-symbols-outlined text-2xl">add_shopping_cart</span>
            Add to Order
          </button>
        </div>
      </div>

      {recommended.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommended.map(item => (
              <FoodCard key={item._id} food={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodDetailPage;
