import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Grid, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import api from '../services/api';
import { fetchMedicines } from '../redux/slices/medicineSlice';
import { addToCart, clearCart, removeFromCart } from '../redux/slices/salesSlice';
export default function POS() {
  const dispatch = useDispatch(); const meds = useSelector((s) => s.medicines.items); const cart = useSelector((s) => s.sales.cart);
  useEffect(() => { dispatch(fetchMedicines({ limit: 50 })); }, [dispatch]);
  const total = cart.reduce((s, i) => s + i.sellingPrice * i.quantity, 0);
  const checkout = async () => { await api.post('/sales', { items: cart.map((i) => ({ medicine: i.medicine, quantity: i.quantity })) }); window.print(); dispatch(clearCart()); };
  return <><Typography variant="h4">POS</Typography><Grid container spacing={2}><Grid item xs={7}><Paper><List>{meds.map((m) => <ListItem key={m._id} secondaryAction={<Button onClick={() => dispatch(addToCart({ medicine: m._id, name: m.name, sellingPrice: m.sellingPrice }))}>Add</Button>}><ListItemText primary={m.name} secondary={`${m.barcode} • Stock ${m.quantity}`} /></ListItem>)}</List></Paper></Grid><Grid item xs={5}><Paper sx={{ p: 2 }}><Typography variant="h6">Cart / Offline Draft</Typography>{cart.map((i) => <ListItem key={i.medicine} secondaryAction={<Button color="error" onClick={() => dispatch(removeFromCart(i.medicine))}>Remove</Button>}><ListItemText primary={`${i.name} x ${i.quantity}`} secondary={`$${(i.sellingPrice * i.quantity).toFixed(2)}`} /></ListItem>)}<Typography variant="h5">Total ${total.toFixed(2)}</Typography><Button variant="contained" disabled={!cart.length} onClick={checkout}>Create invoice & print receipt</Button></Paper></Grid></Grid></>;
}
