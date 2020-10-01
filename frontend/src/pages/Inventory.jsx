import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Paper, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material';
import { fetchMedicines, setQuery } from '../redux/slices/medicineSlice';
import useDebounce from '../hooks/useDebounce';
export default function Inventory() {
  const dispatch = useDispatch(); const { items, query } = useSelector((s) => s.medicines); const [category, setCategory] = useState(''); const debounced = useDebounce(query);
  useEffect(() => { dispatch(fetchMedicines({ search: debounced, category })); }, [dispatch, debounced, category]);
  return <><Typography variant="h4">Inventory</Typography><TextField margin="normal" label="Search / barcode" value={query} onChange={(e) => dispatch(setQuery(e.target.value))} /><TextField margin="normal" sx={{ ml: 2 }} label="Category" value={category} onChange={(e) => setCategory(e.target.value)} /><Paper><Table><TableHead><TableRow>{['Name','Barcode','Category','Qty','Expiry','Price'].map((h) => <TableCell key={h}>{h}</TableCell>)}</TableRow></TableHead><TableBody>{items.map((m) => <TableRow key={m._id} hover><TableCell>{m.name}</TableCell><TableCell>{m.barcode}</TableCell><TableCell>{m.category}</TableCell><TableCell>{m.quantity}</TableCell><TableCell>{new Date(m.expiryDate).toLocaleDateString()}</TableCell><TableCell>${m.sellingPrice}</TableCell></TableRow>)}</TableBody></Table></Paper></>;
}
