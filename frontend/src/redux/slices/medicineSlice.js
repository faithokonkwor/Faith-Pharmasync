import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
export const fetchMedicines = createAsyncThunk('medicines/list', async (params) => (await api.get('/medicines', { params })).data);
const slice = createSlice({
  name: 'medicines', initialState: { items: [], total: 0, loading: false, query: '' }, reducers: { setQuery: (s, a) => { s.query = a.payload; }, applyInventoryUpdate: (s, a) => { const item = s.items.find((m) => m._id === a.payload.medicineId); if (item) item.quantity = a.payload.quantity; } },
  extraReducers: (b) => b.addCase(fetchMedicines.pending, (s) => { s.loading = true; }).addCase(fetchMedicines.fulfilled, (s, a) => { s.loading = false; s.items = a.payload.items; s.total = a.payload.total; }).addCase(fetchMedicines.rejected, (s) => { s.loading = false; }),
});
export const { setQuery, applyInventoryUpdate } = slice.actions;
export default slice.reducer;
