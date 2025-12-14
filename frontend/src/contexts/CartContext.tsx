import { createContext, useContext, useState, ReactNode } from 'react';
import { Sweet } from '../types';

interface CartItem {
  sweet: Sweet;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (sweet: Sweet, quantity?: number) => void;
  removeFromCart: (sweetId: number) => void;
  updateQuantity: (sweetId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  isInCart: (sweetId: number) => boolean;
  getCartQuantity: (sweetId: number) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (sweet: Sweet, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.sweet.id === sweet.id);
      const currentCartQuantity = existingItem ? existingItem.quantity : 0;
      const availableQuantity = sweet.quantity - currentCartQuantity;
      
      if (existingItem) {
        // Update quantity if item already exists
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > sweet.quantity || quantity > availableQuantity) {
          // Can't add more than available
          return prevItems;
        }
        return prevItems.map((item) =>
          item.sweet.id === sweet.id
            ? { ...item, quantity: newQuantity }
            : item
        );
      } else {
        // Add new item to cart
        if (quantity > availableQuantity) {
          return prevItems;
        }
        return [...prevItems, { sweet, quantity }];
      }
    });
  };

  const removeFromCart = (sweetId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.sweet.id !== sweetId));
  };

  const updateQuantity = (sweetId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(sweetId);
      return;
    }

    setCartItems((prevItems) => {
      const item = prevItems.find((item) => item.sweet.id === sweetId);
      if (item && quantity > item.sweet.quantity) {
        // Can't exceed total available quantity
        return prevItems;
      }
      return prevItems.map((item) =>
        item.sweet.id === sweetId ? { ...item, quantity } : item
      );
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      return total + Number(item.sweet.price) * item.quantity;
    }, 0);
  };

  const isInCart = (sweetId: number) => {
    return cartItems.some((item) => item.sweet.id === sweetId);
  };

  const getCartQuantity = (sweetId: number) => {
    const item = cartItems.find((item) => item.sweet.id === sweetId);
    return item ? item.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
        isInCart,
        getCartQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

