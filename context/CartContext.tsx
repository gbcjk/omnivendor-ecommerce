
import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductVariant } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  removeFromCart: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('omnivendor_cart');
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
  }, []);

  const persistCart = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem('omnivendor_cart', JSON.stringify(newItems));
  };

  const addToCart = (product: Product, variant: ProductVariant, quantity: number) => {
    const existing = items.find(i => i.variantId === variant.id);
    if (existing) {
      updateQuantity(variant.id, existing.quantity + quantity);
    } else {
      persistCart([...items, { productId: product.id, variantId: variant.id, quantity, product, variant }]);
    }
  };

  const removeFromCart = (variantId: string) => {
    persistCart(items.filter(i => i.variantId !== variantId));
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    if (quantity < 1) return;
    persistCart(items.map(i => i.variantId === variantId ? { ...i, quantity } : i));
  };

  const clearCart = () => persistCart([]);

  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);
  const subtotal = items.reduce((acc, i) => acc + (i.variant.price * i.quantity), 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
