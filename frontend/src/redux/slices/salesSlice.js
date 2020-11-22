import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({ name: 'sales', initialState: { cart: JSON.parse(localStorage.getItem('draftSale') || '[]') }, reducers: { addToCart: (s, a) => { const found = s.cart.find((i) => i.medicine === a.payload.medicine); found ? found.quantity++ : s.cart.push({ ...a.payload, quantity: 1 }); localStorage.setItem('draftSale', JSON.stringify(s.cart)); }, clearCart: (s) => { s.cart = []; localStorage.removeItem('draftSale'); }, removeFromCart: (s, a) => { s.cart = s.cart.filter((i) => i.medicine !== a.payload); localStorage.setItem('draftSale', JSON.stringify(s.cart)); } } });
export const { addToCart, clearCart, removeFromCart } = slice.actions;
export default slice.reducer;
