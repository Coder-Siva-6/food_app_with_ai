import React, { useEffect, useState } from 'react';
import FoodCard from './FoodCard';
import api from '../../api';
import { useNavigationStore } from '../../store/navigationStore';

const PopularFoodsSection = React.memo(() => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigationStore((state) => state.navigate);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await api.get('/foods');
        setFoods(res.data.slice(0, 4)); // Get top 4
      } catch (err) {
        console.error('Failed to fetch foods', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Popular Today</h2>
          <button 
            onClick={() => navigate('menu')}
            className="text-orange-600 text-sm font-semibold flex items-center gap-1 hover:underline cursor-pointer"
          >
            View all <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {foods.map(food => (
              <FoodCard key={food._id} food={{...food, id: food._id}} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
});

export default PopularFoodsSection;
