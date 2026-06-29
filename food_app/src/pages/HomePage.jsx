import React, { Suspense } from 'react';

// Lazy load components for performance
const HeroSection = React.lazy(() => import('../components/Home/HeroSection'));
const CategoriesSection = React.lazy(() => import('../components/Home/CategoriesSection'));
const PopularFoodsSection = React.lazy(() => import('../components/Home/PopularFoodsSection'));
const SpecialOffersBanner = React.lazy(() => import('../components/Home/SpecialOffersBanner'));
const WhyChooseUsSection = React.lazy(() => import('../components/Home/WhyChooseUsSection'));
const CustomerReviewsSection = React.lazy(() => import('../components/Home/CustomerReviewsSection'));
const NewsletterSignupSection = React.lazy(() => import('../components/Home/NewsletterSignupSection'));

const SectionLoader = () => (
  <div className="py-12 flex justify-center items-center">
    <div className="animate-pulse bg-gray-200 h-64 w-full max-w-7xl rounded-3xl"></div>
  </div>
);

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Suspense fallback={<SectionLoader />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <CategoriesSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <PopularFoodsSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <SpecialOffersBanner />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <WhyChooseUsSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <CustomerReviewsSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <NewsletterSignupSection />
      </Suspense>
    </div>
  );
};

export default HomePage;
