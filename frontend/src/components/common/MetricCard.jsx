import { Card, CardContent, Typography } from '@mui/material';
export default function MetricCard({ title, value, color = 'primary.main' }) {
  return <Card><CardContent><Typography color="text.secondary">{title}</Typography><Typography variant="h4" color={color}>{value}</Typography></CardContent></Card>;
}
