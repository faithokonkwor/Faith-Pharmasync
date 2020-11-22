import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
export const login = createAsyncThunk('auth/login', async (payload) => (await api.post('/auth/login', payload)).data);
const slice = createSlice({
  name: 'auth',
  initialState: { user: JSON.parse(localStorage.getItem('user') || 'null'), token: localStorage.getItem('token'), loading: false },
  reducers: { logout: (state) => { state.user = null; state.token = null; localStorage.clear(); } },
  extraReducers: (b) => b.addCase(login.pending, (s) => { s.loading = true; }).addCase(login.fulfilled, (s, a) => { s.loading = false; s.user = a.payload.user; s.token = a.payload.token; localStorage.setItem('token', a.payload.token); localStorage.setItem('user', JSON.stringify(a.payload.user)); }).addCase(login.rejected, (s) => { s.loading = false; }),
});
export const { logout } = slice.actions;
export default slice.reducer;
