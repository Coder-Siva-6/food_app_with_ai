import React from 'react';
import LoginIllustration from '../components/LoginIllustration';
import RegisterForm from '../components/RegisterForm';

const RegisterPage = () => {
  return (
    <div className="flex-grow flex items-center justify-center py-12">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[75vh] gap-12 px-6 md:px-8 overflow-hidden">
        <LoginIllustration />
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;
