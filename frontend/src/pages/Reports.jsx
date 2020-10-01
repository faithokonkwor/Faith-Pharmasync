import { useEffect, useState } from 'react';
import { Button, Grid, Paper, Typography } from '@mui/material';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js';
import api from '../services/api';
ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend);
export default function Reports() {
  const [data, setData] = useState({ monthlySales: [], topMedicines: [], inventoryValuation: [] });
  useEffect(() => { api.get('/reports/analytics').then((r) => setData(r.data)); }, []);
  const labels = data.monthlySales.map((m) => `${m._id.month}/${m._id.year}`);
  return <><Typography variant="h4">Reports & Analytics</Typography><Button href={`${process.env.REACT_APP_API_URL}/reports/export/monthly-sales.csv`}>Export CSV</Button><Grid container spacing={2}><Grid item xs={12} md={6}><Paper sx={{ p: 2 }}><Line data={{ labels, datasets: [{ label: 'Revenue', data: data.monthlySales.map((m) => m.revenue), borderColor: '#1976d2' }] }} /></Paper></Grid><Grid item xs={12} md={6}><Paper sx={{ p: 2 }}><Bar data={{ labels: data.topMedicines.map((m) => m._id), datasets: [{ label: 'Top-selling medicines', data: data.topMedicines.map((m) => m.quantity), backgroundColor: '#2e7d32' }] }} /></Paper></Grid><Grid item xs={12} md={6}><Paper sx={{ p: 2 }}><Pie data={{ labels: data.inventoryValuation.map((m) => m._id), datasets: [{ label: 'Retail valuation', data: data.inventoryValuation.map((m) => m.retailValue) }] }} /></Paper></Grid></Grid></>;
}
