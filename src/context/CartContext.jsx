import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const getInitialCart = () => {
  try {
    const saved = localStorage.getItem('vivaha_cart');
    return saved ? JSON.parse(saved) : [];
  } catch { return []; }
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, qty = 1 } = action.payload;
      // Use composite key: id + selectedSize
      const key = item.id + '_' + (item.selectedSize || 'default');
      const exists = state.find(i => (i.id + '_' + (i.selectedSize || 'default')) === key);
      if (exists) {
        return state.map(i => (i.id + '_' + (i.selectedSize || 'default')) === key ? { ...i, qty: i.qty + qty } : i);
      }
      return [...state, { ...item, qty }];
    }
    case 'REMOVE_ITEM': {
      const { id, selectedSize } = action.payload;
      const key = id + '_' + (selectedSize || 'default');
      return state.filter(i => (i.id + '_' + (i.selectedSize || 'default')) !== key);
    }
    case 'UPDATE_QTY': {
      const { id, selectedSize, qty } = action.payload;
      const key = id + '_' + (selectedSize || 'default');
      return state.map(i => (i.id + '_' + (i.selectedSize || 'default')) === key ? { ...i, qty: Math.max(1, qty) } : i);
    }
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], getInitialCart);

  useEffect(() => {
    localStorage.setItem('vivaha_cart', JSON.stringify(cart));
  }, [cart]);

  const addItem = (item, qty = 1) => dispatch({ type: 'ADD_ITEM', payload: { item, qty } });
  const removeItem = (id, selectedSize) => dispatch({ type: 'REMOVE_ITEM', payload: { id, selectedSize } });
  const updateQty = (id, selectedSize, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, selectedSize, qty } });
  const clearCart = () => dispatch({ type: 'CLEAR' });
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQty, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
