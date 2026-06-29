import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cart: [],
  totalItems: 0,
  totalAmount: 0,
  
  addToCart: (item) => 
    set((state) => {
      const existingItem = state.cart.find((i) => i.id === (item._id || item.id));
      let newCart;
      
      const itemId = item._id || item.id;
      
      if (existingItem) {
        newCart = state.cart.map((i) => 
          i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        newCart = [...state.cart, { ...item, id: itemId, quantity: 1 }];
      }
      
      const newTotalItems = newCart.reduce((total, i) => total + i.quantity, 0);
      const newTotalAmount = newCart.reduce((total, i) => total + (i.price * i.quantity), 0);
      
      return { 
        cart: newCart,
        totalItems: newTotalItems,
        totalAmount: newTotalAmount
      };
    }),
    
  removeFromCart: (itemId) =>
    set((state) => {
      const newCart = state.cart.filter((i) => i.id !== itemId);
      
      const newTotalItems = newCart.reduce((total, i) => total + i.quantity, 0);
      const newTotalAmount = newCart.reduce((total, i) => total + (i.price * i.quantity), 0);
      
      return {
        cart: newCart,
        totalItems: newTotalItems,
        totalAmount: newTotalAmount
      };
    }),
    
  updateQuantity: (itemId, quantity) => 
    set((state) => {
      if (quantity <= 0) {
        // If quantity is 0 or less, we should just remove it instead
        const newCart = state.cart.filter((i) => i.id !== itemId);
        const newTotalItems = newCart.reduce((total, i) => total + i.quantity, 0);
        const newTotalAmount = newCart.reduce((total, i) => total + (i.price * i.quantity), 0);
        
        return {
          cart: newCart,
          totalItems: newTotalItems,
          totalAmount: newTotalAmount
        };
      }
      
      const newCart = state.cart.map((i) =>
        i.id === itemId ? { ...i, quantity } : i
      );
      
      const newTotalItems = newCart.reduce((total, i) => total + i.quantity, 0);
      const newTotalAmount = newCart.reduce((total, i) => total + (i.price * i.quantity), 0);
      
      return {
        cart: newCart,
        totalItems: newTotalItems,
        totalAmount: newTotalAmount
      };
    }),
    
  clearCart: () => set({ cart: [], totalItems: 0, totalAmount: 0 })
}));
