import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Alert, Snackbar, ThemeProvider, createTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AppLayout from './layouts/AppLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import POS from './pages/POS';
import Suppliers from './pages/Suppliers';
import Reports from './pages/Reports';
import Users from './pages/Users';
import Settings from './pages/Settings';
import ProtectedRoute from './components/common/ProtectedRoute';
import ErrorBoundary from './components/common/ErrorBoundary';
import useSocketNotifications from './hooks/useSocketNotifications';
import { clearToast } from './redux/slices/uiSlice';
function Shell() { useSocketNotifications(); return <AppLayout />; }
export default function App() {
  const { mode, toast } = useSelector((s) => s.ui); const dispatch = useDispatch(); const theme = createTheme({ palette: { mode, primary: { main: '#1565c0' } } });
  return <ThemeProvider theme={theme}><ErrorBoundary><BrowserRouter><Routes><Route path="/login" element={<Login />} /><Route element={<ProtectedRoute><Shell /></ProtectedRoute>}><Route path="/" element={<Dashboard />} /><Route path="/inventory" element={<Inventory />} /><Route path="/pos" element={<POS />} /><Route path="/suppliers" element={<Suppliers />} /><Route path="/reports" element={<Reports />} /><Route path="/users" element={<ProtectedRoute roles={['Admin']}><Users /></ProtectedRoute>} /><Route path="/settings" element={<Settings />} /></Route></Routes></BrowserRouter><Snackbar open={Boolean(toast)} autoHideDuration={4000} onClose={() => dispatch(clearToast())}>{toast && <Alert severity={toast.severity}>{toast.message}</Alert>}</Snackbar></ErrorBoundary></ThemeProvider>;
}
