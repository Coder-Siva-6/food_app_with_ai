import React, { useState } from 'react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { useNavigationStore } from '../../store/navigationStore';
import api from '../../api';

const FoodCard = React.memo(({ food }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const { user, setUser } = useAuthStore();
  const navigate = useNavigationStore((state) => state.navigate);

  const isFav = user?.favorites?.includes(food._id || food.id);
  const [isFavorite, setIsFavorite] = useState(isFav);

  const handleFavorite = async (e) => {
    e.stopPropagation();
    if (!user) return navigate('login');
    
    setIsFavorite(!isFavorite);
    try {
      const res = await api.post('/auth/favorite', { foodId: food._id || food.id });
      setUser({ ...user, favorites: res.data.favorites });
    } catch (err) {
      setIsFavorite(isFav);
      console.error('Failed to toggle favorite');
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!user) {
      navigate('login');
      return;
    }
    addToCart(food);
  };

  const handleCardClick = () => {
    navigate('foodDetail', { food });
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img alt={food.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={food.image} />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform cursor-pointer" onClick={handleFavorite}>
          <span className={`material-symbols-outlined text-[20px] ${isFavorite ? 'text-red-500' : 'text-gray-400'}`} style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}>
            favorite
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <span className="material-symbols-outlined text-[18px] text-orange-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="text-sm font-semibold text-gray-900">{food.rating}</span>
        </div>
      </div>
      <div className="p-5 flex flex-col h-fit flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{food.title}</h3>
          <span className="text-orange-600 font-bold text-lg">${Number(food.price).toFixed(2)}</span>
        </div>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">{food.description}</p>
        <button 
          onClick={handleAddToCart}
          className="w-full py-3 bg-orange-50 text-orange-600 rounded-xl font-bold text-sm hover:bg-orange-600 hover:text-white active:scale-[0.98] transition-colors flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
          Add to Cart
        </button>
      </div>
    </div>
  );
});

export default FoodCard;
