import { createSlice } from '@reduxjs/toolkit';
const slice = createSlice({ name: 'ui', initialState: { mode: localStorage.getItem('mode') || 'light', toast: null }, reducers: { toggleMode: (s) => { s.mode = s.mode === 'light' ? 'dark' : 'light'; localStorage.setItem('mode', s.mode); }, showToast: (s, a) => { s.toast = a.payload; }, clearToast: (s) => { s.toast = null; } } });
export const { toggleMode, showToast, clearToast } = slice.actions;
export default slice.reducer;
