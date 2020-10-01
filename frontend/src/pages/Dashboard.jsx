import { useEffect, useState } from 'react';
import { Grid, Typography } from '@mui/material';
import MetricCard from '../components/common/MetricCard';
import api from '../services/api';
export default function Dashboard() {
  const [data, setData] = useState({});
  useEffect(() => { api.get('/reports/dashboard').then((r) => setData(r.data)); }, []);
  return <><Typography variant="h4" gutterBottom>Dashboard</Typography><Grid container spacing={2}>{[['Total medicines', data.totalMedicines], ['Out of stock', data.outOfStock, 'error.main'], ['Near expiry', data.nearExpiry, 'warning.main'], ['Daily sales', `$${Number(data.dailySales || 0).toFixed(2)}`], ['Monthly revenue', `$${Number(data.monthlyRevenue || 0).toFixed(2)}`]].map(([t, v, c]) => <Grid item xs={12} sm={6} md={3} key={t}><MetricCard title={t} value={v || 0} color={c} /></Grid>)}</Grid></>;
}
