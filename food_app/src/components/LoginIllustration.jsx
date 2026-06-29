import React from 'react';

const LoginIllustration = React.memo(() => {
  return (
    <div className="hidden md:flex items-center justify-center bg-gray-50 rounded-2xl relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-orange-200 rounded-full blur-3xl"></div>
      </div>
      <img
        alt="Gourmet Burger Illustration"
        className="w-full h-full object-contain p-12 transform hover:scale-105 transition-transform duration-700 ease-out"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2OifsT0WeNBJmvyvG_kYJBulmGRSlM2MTdz2MTyl2t-Wz2_Zjiwk2F7NbSYXHPS0Luiz0RAD_QAbTqA-baxGeBam0tMnZ7YBA6CKpMReVI9JpvPJYzV8AcxpL9X6A61-DpFGCoQOi5iAlEn8bpqqeHzq0vI4JM5SZR4RRbZAEsp21ZC7e0iE-V00iACGucAjCVApjoc2StXp3hVH8zlqFQZELI6M42WjmujnLb7b8mvqDESDj0qk"
      />
    </div>
  );
});

export default LoginIllustration;
