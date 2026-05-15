import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user } = useAuth();

  const fetchCart = async () => {
    if (!user) return setCart([]);
    try { const res = await API.get('/cart'); setCart(res.data); } catch {}
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (product_id, quantity = 1) => {
    await API.post('/cart', { product_id, quantity });
    fetchCart();
  };
  const updateItem = async (id, quantity) => {
    await API.put(`/cart/${id}`, { quantity });
    fetchCart();
  };
  const removeItem = async (id) => {
    await API.delete(`/cart/${id}`);
    fetchCart();
  };
  const clearCart = async () => {
    await API.delete('/cart/clear');
    setCart([]);
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + (i.price * i.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, addToCart, updateItem, removeItem, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);