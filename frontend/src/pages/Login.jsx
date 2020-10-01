import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';
import { login } from '../redux/slices/authSlice';
export default function Login() {
  const dispatch = useDispatch(); const { user, loading } = useSelector((s) => s.auth); const [form, setForm] = useState({ email: 'admin@pharmasync.local', password: 'Password123!' });
  if (user) return <Navigate to="/" />;
  return <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', bgcolor: 'primary.dark' }}><Card sx={{ width: 380 }}><CardContent><Typography variant="h4" gutterBottom>Pharmasync Login</Typography><TextField fullWidth margin="normal" label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /><TextField fullWidth margin="normal" label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><Button fullWidth variant="contained" disabled={loading} onClick={() => dispatch(login(form))}>Sign in</Button></CardContent></Card></Box>;
}
