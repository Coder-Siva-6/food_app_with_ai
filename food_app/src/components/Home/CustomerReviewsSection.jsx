import React from 'react';

const reviews = [
  {
    rating: 5,
    text: "The best food delivery service I've ever used. The interface is slick, and the food arrived earlier than expected. The packaging was eco-friendly too!",
    author: 'Sarah Jenkins',
    role: 'Graphic Designer',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOC-kYykuMqKXmBNa3GbVyvh-YV3E2kns6mWvuwF6LNhDpcX5TcUwgJmdOKQDQF4V-HGHw2PEW4dlhhzplN2fWFCIeT8c4FeQiaoy4pm0ImqxzNNgOhAj2Nw3_LqGAl5dauoJ5kGEYo4aF9RSB5Pamm9xRCi8n9c3acnD5ulUG6RjCbmynfAhEnxz99e95omKHvsmw7V6Xsc1IduZRp5DqDKqzNsXAH11m7wt_BM304zM8DEgV0XQ'
  },
  {
    rating: 4.5,
    text: "Finally, a service that understands 'Premium'. The food quality is consistently high, and I love the curated suggestions. Highly recommended!",
    author: 'Marcus Thorne',
    role: 'Software Architect',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbXaSIKATW3TI1vtRjWOKLY8jnBcoaDWAdsWtKUlSl0dSTRX-qzfYOYxGf2vlUZFF8OwNi2FvoF6iKh8u-VkLhfRwDxXUBDbBRMPuWZUMt7DRmhKOzwaWoJ3GtPFbJoNbeLi27xbnbU0tTmYlu-eEKOukVNkBI0CQ5w30nA5A3Z3nSthZLC_ZheTFRc38VlddmLLY6th_ATxcE5c5O49jy9wIjBkBZxPcjg035VhRmgjbEMea8CBs'
  },
  {
    rating: 5,
    text: "Their customer support is actually helpful. Had a small issue with my order and they resolved it in minutes. Plus, the pizza was divine.",
    author: 'Elena Rodriguez',
    role: 'Content Creator',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1bPhjcs5Li8cIo17siAxc6533HepWz8D1sDsaW2dU_OpXKLCCJbKyyicCe7zqIqq90taj7ydE_d0gGE93_ABtAnKCpeOXbOTRGEdFdOSqng8pIl3l1DcYXHjquKoUvuJyK7TILuwzBxTgTPjiwh2x7B4Ri1PG24vTTHAeh7DEOwD9858Bnew8Fxv8csN7Azo-88sipogb7N_D3OQ6R2Wnka6HBq6wrbVk7D-NDK_7CjAcvMIRo0A'
  }
];

const renderStars = (rating) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(
        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
      );
    } else if (i === Math.ceil(rating)) {
      stars.push(
        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
      );
    } else {
      stars.push(
        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>star</span>
      );
    }
  }
  return stars;
};

const CustomerReviewsSection = React.memo(() => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900">What Our Foodies Say</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-gray-100 rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex gap-1 text-orange-600">
                {renderStars(review.rating)}
              </div>
              <p className="text-base italic text-gray-900 flex-grow">"{review.text}"</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img className="w-full h-full object-cover" src={review.image} alt={review.author} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{review.author}</p>
                  <p className="text-xs text-gray-600">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default CustomerReviewsSection;
