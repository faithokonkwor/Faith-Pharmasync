import { useEffect, useState } from 'react';
import { Button, Paper, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material';
import api from '../services/api';
export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]); const [form, setForm] = useState({ companyName: '', contactPerson: '', phone: '', email: '', address: '' });
  const load = () => api.get('/suppliers').then((r) => setSuppliers(r.data)); useEffect(load, []);
  const save = async () => { await api.post('/suppliers', form); setForm({ companyName: '', contactPerson: '', phone: '', email: '', address: '' }); load(); };
  return <><Typography variant="h4">Suppliers</Typography>{Object.keys(form).map((k) => <TextField key={k} label={k} margin="dense" sx={{ mr: 1 }} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />)}<Button variant="contained" onClick={save}>Add</Button><Paper><Table><TableHead><TableRow><TableCell>Company</TableCell><TableCell>Contact</TableCell><TableCell>Phone</TableCell><TableCell>Balance</TableCell></TableRow></TableHead><TableBody>{suppliers.map((s) => <TableRow key={s._id}><TableCell>{s.companyName}</TableCell><TableCell>{s.contactPerson}</TableCell><TableCell>{s.phone}</TableCell><TableCell>{s.paymentBalance}</TableCell></TableRow>)}</TableBody></Table></Paper></>;
}
