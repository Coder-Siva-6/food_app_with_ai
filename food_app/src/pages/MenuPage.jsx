import React, { useEffect, useState } from 'react';
import FoodCard from '../components/Home/FoodCard';
import { useNavigationStore } from '../store/navigationStore';
import api from '../api';

const MenuPage = () => {
  const { search, categoryId } = useNavigationStore((state) => state.params) || {};
  const [allFoods, setAllFoods] = useState([]);
  const [displayedFoods, setDisplayedFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(categoryId || 'All');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const catRes = await api.get('/categories');
        setCategories(catRes.data);
      } catch (err) {
        console.error('Failed to fetch categories', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch all foods once
  useEffect(() => {
    const fetchAllFoods = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/foods?limit=1000`);
        setAllFoods(res.data);
      } catch (err) {
        console.error('Failed to fetch foods', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllFoods();
  }, []);

  // Filter and shuffle on the frontend
  useEffect(() => {
    let filtered = [...allFoods];

    // Search filter
    if (search) {
      const lowerSearch = search.toLowerCase();
      filtered = filtered.filter(f => f.title.toLowerCase().includes(lowerSearch));
    }

    // Category filter
    if (activeCategory !== 'All') {
      filtered = filtered.filter(f => {
        const catId = f.category?._id || f.category;
        return catId === activeCategory;
      });
    } else if (!search) {
      // Shuffle only if showing 'All' and no search is active
      filtered = filtered.sort(() => Math.random() - 0.5);
    }

    setDisplayedFoods(filtered);
  }, [allFoods, activeCategory, search]);

  return (
    <div className="flex flex-col min-h-screen pt-[72px]">
      {/* Hero Section */}
      <section className="bg-gray-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Our Gourmet Selection</h1>
          <p className="text-gray-600 max-w-2xl text-lg">
            Explore our curated menu of exquisite flavors, crafted by master chefs using the finest seasonal ingredients. From wood-fired pizzas to artisanal desserts, every bite is a journey.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="sticky top-[72px] z-40 bg-white shadow-sm py-4 px-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="font-bold text-gray-900 whitespace-nowrap flex items-center gap-2">
            <span className="material-symbols-outlined text-orange-600">filter_list</span>
            Filter by Category:
          </span>
          <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar pb-2 sm:pb-0">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`flex-none px-6 py-2 rounded-full text-sm font-bold transition-all border-2 ${activeCategory === 'All' ? 'bg-orange-600 border-orange-600 text-white shadow-md shadow-orange-600/20' : 'bg-transparent border-gray-200 text-gray-600 hover:border-orange-600 hover:text-orange-600'}`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button 
                key={cat._id}
                onClick={() => setActiveCategory(cat._id)}
                className={`flex-none px-6 py-2 rounded-full text-sm font-bold transition-all border-2 ${activeCategory === cat._id ? 'bg-orange-600 border-orange-600 text-white shadow-md shadow-orange-600/20' : 'bg-transparent border-gray-200 text-gray-600 hover:border-orange-600 hover:text-orange-600'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Food List Grid */}
      <section className="py-12 px-6 flex-grow">
        <div className="max-w-7xl mx-auto">
          {displayedFoods.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedFoods.map((food) => (
                <FoodCard key={food._id} food={{...food, id: food._id}} />
              ))}
            </div>
          ) : !loading ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-xl font-medium">No items found in this category.</p>
            </div>
          ) : null}
          
          {loading && (
            <div className="flex justify-center p-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
