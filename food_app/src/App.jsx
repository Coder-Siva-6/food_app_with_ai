import React, { Suspense, useEffect } from 'react';
import Layout from './components/Layout';
import { useNavigationStore } from './store/navigationStore';
import { useAuthStore } from './store/authStore';
import api from './api';

// Lazily load pages for performance
const HomePage = React.lazy(() => import('./pages/HomePage'));
const LoginPage = React.lazy(() => import('./pages/LoginPage'));
const RegisterPage = React.lazy(() => import('./pages/RegisterPage'));
const MenuPage = React.lazy(() => import('./pages/MenuPage'));
const OrderSummaryPage = React.lazy(() => import('./pages/OrderSummaryPage'));
const FoodDetailPage = React.lazy(() => import('./pages/FoodDetailPage'));

function App() {
  const currentPage = useNavigationStore((state) => state.currentPage);
  const { user, setUser, logout } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const res = await api.get('/auth/me');
        setUser(res.data.user);
      } catch (err) {
        logout(); 
      }
    };
    initAuth();
  }, [setUser, logout]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'login': return <LoginPage />;
      case 'register': return <RegisterPage />;
      case 'menu': return <MenuPage />;
      case 'orders': return <OrderSummaryPage />;
      case 'foodDetail': return <FoodDetailPage />;
      default: return <HomePage />;
    }
  };

  return (
    <Suspense 
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50 text-orange-600">
          <div className="text-2xl font-bold animate-pulse">Loading...</div>
        </div>
      }
    >
      <Layout>
        {renderPage()}
      </Layout>
    </Suspense>
  );
}

export default App;
