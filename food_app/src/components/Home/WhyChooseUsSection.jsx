import React from 'react';

const features = [
  {
    icon: 'speed',
    title: 'Super Fast Delivery',
    description: "Your hunger won't have to wait. We deliver your favorite meals in under 30 minutes, piping hot."
  },
  {
    icon: 'eco',
    title: 'Always Fresh Food',
    description: 'We source ingredients only from certified local vendors to ensure every bite is fresh and healthy.'
  },
  {
    icon: 'verified_user',
    title: 'Best Quality Guarantee',
    description: "Rigorous quality checks for every kitchen. If you're not satisfied, your next meal is on us."
  }
];

const WhyChooseUsSection = React.memo(() => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Why Choose Lumière Eats?</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We don't just deliver food, we deliver a premium dining experience that sets a new standard for quality and service.
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="p-12 bg-white rounded-3xl text-center flex flex-col items-center gap-4 shadow-lg border border-gray-100">
            <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 mb-4">
              <span className="material-symbols-outlined text-4xl">{feature.icon}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
});

export default WhyChooseUsSection;
