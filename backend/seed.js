const mongoose = require('mongoose');
const Category = require('./models/Category');
const Food = require('./models/Food');

mongoose.connect(process.env.MONGO_URI);

const seedDatabase = async () => {
  try {
    // Clear existing data
    await Category.deleteMany({});
    await Food.deleteMany({});

    // Create Categories
    const categoriesData = [
      { label: 'Pizza', icon: 'local_pizza' },
      { label: 'Burger', icon: 'lunch_dining' },
      { label: 'Biryani', icon: 'restaurant_menu' },
      { label: 'Chinese', icon: 'ramen_dining' },
      { label: 'Desserts', icon: 'icecream' },
      { label: 'Drinks', icon: 'local_bar' },
      { label: 'Salads', icon: 'eco' },
      { label: 'Sushi', icon: 'set_meal' },
    ];

    const categories = await Category.insertMany(categoriesData);
    const catMap = {};
    categories.forEach(c => { catMap[c.label] = c._id; });

    // Procedurally generate 60 foods
    const adjectives = ['Spicy', 'Gourmet', 'Crispy', 'Classic', 'Royal', 'Smoky', 'Truffle', 'Cheesy', 'Vegan', 'Ultimate', 'Sizzling', 'Creamy'];
    const bases = {
      'Pizza': ['Margherita', 'Pepperoni', 'Hawaiian', 'BBQ Chicken', 'Veggie Supreme', 'Meat Lovers'],
      'Burger': ['Cheeseburger', 'Double Patty', 'Chicken Fillet', 'Mushroom Swiss', 'Wagyu Beef'],
      'Biryani': ['Chicken Dum Biryani', 'Mutton Biryani', 'Paneer Tikka Biryani', 'Egg Biryani', 'Hyderabadi Special'],
      'Chinese': ['Hakka Noodles', 'Manchurian', 'Fried Rice', 'Spring Rolls', 'Dim Sums', 'Sweet & Sour Chicken'],
      'Desserts': ['Lava Cake', 'Cheesecake', 'Brownie Sundae', 'Tiramisu', 'Macarons', 'Gelato'],
      'Drinks': ['Mojito', 'Iced Latte', 'Mango Lassi', 'Cold Brew', 'Berry Smoothie', 'Lemonade'],
      'Salads': ['Caesar Salad', 'Greek Salad', 'Quinoa Bowl', 'Caprese', 'Garden Fresh'],
      'Sushi': ['California Roll', 'Spicy Tuna Roll', 'Dragon Roll', 'Salmon Nigiri', 'Sashimi Platter']
    };

    const descriptions = [
      'A delightful culinary experience prepared with the finest seasonal ingredients.',
      'Perfectly balanced flavors with a secret blend of herbs and spices.',
      'Our chef\'s signature dish, slow-cooked to absolute perfection.',
      'A classic comfort food elevated with premium, organic produce.',
      'Rich, savory, and incredibly satisfying for your tastebuds.'
    ];

    const imageLinks = [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyxAvWqpGpdfFrZl7PyDqfo1MA7PmE8vHZF22x8OEiFZjv3bANrdYTsYWdqV16uanNPqzQPqMEXYtc-ZPYxE_s2k67rZdQyGWA9ykLy3h6eOXnWLQQ_A8v3EVZ8OQHFznqGsCU65M30GnmLDeED8ZcOQtjknXZIcxFsH-eyxAk0MhfuADx0Jeaf9IFXXEEHJmW84jzqwSGMlwbdhzBT2F9vSWTRLLvec9Yr-hXKqYzZVamXA4P5PY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDpmtl_Edw3vBKIKbwUR_3of9zvk9pxJS_EiRPZ5Sn2g5B_XB5hNQ9l6rQq3ZQG-pwYIetrt6idBQ1vXFhtyPuZq5omU_PBLv4nbuJwj8athF1F6hkuF2OT7p1y4qcpSf2OJC60QDiElDOOzwLIi464FH0AACbRh1viYmz-4XOBMfcWalJGf3opmAUDq3X2mdA2-NZO4iYHIRtpOr_hWo4sot_QICSjKjOL4vY_PNAsKOZrSvsYH-U',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVkeVllKiRWAUrm_9jz_VymBEt1yo0lNO4-AN0rnv0Q0jw4xpV1-XabNS8qgUd-_Gu9a0AYw0ZBizSzlzo-OK2SOa-iM2iVgLRUM2vpqQb6nRdmtoQfnALlyu18MHV9jBxv5RliTmUCV0b4iY6xvZb78W2E3MX7N7htAzRoC0PujebFXJI6-brJlee7WLkyCm9Ys_NtFoF9LNhm5-SRZ2PmuYBnL_AhSrx_k08IWdWI5C49KpWHwc',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDY_eH2E1zf67-bGXbBZA__sMQzGBruO5LmNoIEn2heiq9L-SRBQ4qEswMOM5-6g1mnA6g69CDs7fo4X234JS205XF3RaFxrcPIcHb3E-Ue3xCh4YEmEbdD5lFrSDX1pcpc_Y2DJSHYKNNAzn3u1vqPeLgA9rDBG7htGMud3QiaA_Ka7HJlGQVhbEXmbe0guubRExhVs8B_Vx-LlvlsJHe6qUh6xD-TvcsFQN-dcd5WLUeRq9iR6k4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvAq4F0j6oeThUpfXfafBaQ28tNUJQrLjd47Sk0YIJc1S4tYTGx9U8Tb2AeMPX0z20wEglTMwb4F5Tp-Cy2cRy5WlY3nc2me3KTrAAa54pDqZdq-mGgYSWgiAoU17UCLfpK2XEfcxNWnSmz0PDyAac2ZtJwaPHnQd2p6ruN0tAda7yDrHnDdWyrOgo3teCAzyCdiMI9yhwtzaS0DM0cH8RfSNvp-ZvS6PmGNhpxLEBTK5XUxyQJOY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQinkXHEY8iTonRd_thCSvoLJGR_WaWPZE8lnHkerVWvSsZn3Kv4V5WGjlmQZ-p4Fzp3epu7LLZ_wE00yGZ3HKDTG5rUy2xB4Se65VEUTorGM4B45ym9_rGJB9oP2dbDj1c8WS-Djfy8JM8MNTsxVpxOiAoDdTVl43j3J4rVnMRkLMKr-k-tbx4a1JakTGDucewG5kYZ60nLaiU8FJpotQoO8mxIee5O51MKgvKkDgWJVhydur8DE'
    ];

    const foodsData = [];
    for (let i = 0; i < 60; i++) {
      const catKeys = Object.keys(bases);
      const catName = catKeys[Math.floor(Math.random() * catKeys.length)];
      const baseName = bases[catName][Math.floor(Math.random() * bases[catName].length)];
      const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
      const desc = descriptions[Math.floor(Math.random() * descriptions.length)];
      const img = imageLinks[Math.floor(Math.random() * imageLinks.length)];

      foodsData.push({
        title: `${adj} ${baseName}`,
        rating: (4.0 + Math.random()).toFixed(1),
        description: desc,
        price: (Math.random() * 20 + 5).toFixed(2),
        image: img,
        category: catMap[catName],
        orderCount: Math.floor(Math.random() * 50)
      });
    }

    await Food.insertMany(foodsData);
    console.log('Database seeded with categories and 60 foods!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedDatabase();
