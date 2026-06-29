import React, { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigationStore } from '../store/navigationStore';
import api from '../api';

const Header = React.memo(() => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigationStore((state) => state.navigate);
  const toggleAboutDrawer = useNavigationStore((state) => state.toggleAboutDrawer);
  
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (search.trim()) {
        setIsSearching(true);
        try {
          const res = await api.get(`/foods?search=${encodeURIComponent(search.trim())}&limit=5`);
          setResults(res.data);
          setShowDropdown(true);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setResults([]);
        setShowDropdown(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const handleLogout = () => {
    logout();
    navigate('home');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setShowDropdown(false);
      navigate('menu', { search: search.trim() });
    }
  };

  const handleResultClick = (food) => {
    setShowDropdown(false);
    setSearch('');
    navigate('foodDetail', { food });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8 flex-1">
          <button
            className="text-2xl font-black text-orange-600 tracking-tighter cursor-pointer shrink-0"
            onClick={() => navigate('home')}
          >
            LUMIÈRE EATS
          </button>
          
          <div ref={searchRef} className="hidden lg:block relative w-full max-w-md z-50">
            <form onSubmit={handleSearch} className="relative w-full">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
              <input 
                type="text" 
                placeholder="Search for food..."
                value={search}
                onFocus={() => { if (search.trim()) setShowDropdown(true); }}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-gray-100 text-gray-900 rounded-full pl-12 pr-4 py-2 focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all outline-none"
              />
              {isSearching && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <div className="animate-spin h-4 w-4 border-2 border-orange-500 border-t-transparent rounded-full"></div>
                </div>
              )}
            </form>

            {/* Dropdown */}
            {showDropdown && results.length > 0 && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col">
                {results.map((item) => (
                  <button 
                    key={item._id}
                    onClick={() => handleResultClick(item)}
                    className="flex items-center gap-4 p-3 hover:bg-orange-50 transition-colors text-left border-b border-gray-50 last:border-0"
                  >
                    <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                      <p className="text-orange-600 font-semibold text-xs">${item.price}</p>
                    </div>
                  </button>
                ))}
                <button 
                  onClick={handleSearch}
                  className="w-full text-center p-3 text-sm font-semibold text-orange-600 hover:bg-orange-50 transition-colors bg-gray-50"
                >
                  See all results
                </button>
              </div>
            )}
            
            {showDropdown && results.length === 0 && search.trim() && !isSearching && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-6 text-center text-gray-500">
                No matching foods found.
              </div>
            )}
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <button
            className="text-base text-gray-600 hover:text-orange-600 transition-colors duration-200 cursor-pointer"
            onClick={() => navigate('home')}
          >
            Home
          </button>
          <button
            className="text-base text-gray-600 hover:text-orange-600 transition-colors duration-200 cursor-pointer"
            onClick={() => navigate('menu')}
          >
            Menu
          </button>
          <button
            className="text-base text-gray-600 hover:text-orange-600 transition-colors duration-200 cursor-pointer"
            onClick={toggleAboutDrawer}
          >
            About
          </button>
          
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-gray-900">Hi, {user.username}</span>
              <button 
                onClick={handleLogout}
                className="bg-gray-100 text-gray-900 px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <button 
              onClick={() => navigate('login')}
              className="bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-orange-700 active:scale-[0.98] transition-all"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
});

export default Header;
