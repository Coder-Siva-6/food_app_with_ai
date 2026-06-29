import React, { useEffect, useState } from 'react';
import api from '../../api';
import { useNavigationStore } from '../../store/navigationStore';

const CategoriesSection = React.memo(() => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigationStore((state) => state.navigate);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to fetch categories', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Popular Categories</h2>
            <p className="text-gray-600">Craving something specific?</p>
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((category) => (
              <div 
                key={category._id} 
                onClick={() => navigate('menu', { categoryId: category._id })}
                className="flex flex-col items-center gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-orange-500 group transition-all cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-orange-600 text-3xl">
                    {category.icon}
                  </span>
                </div>
                <span className="text-sm font-semibold group-hover:text-white text-gray-900">
                  {category.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
});

export default CategoriesSection;
