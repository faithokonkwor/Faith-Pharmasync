import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { connectSocket } from '../services/socket';
import { showToast } from '../redux/slices/uiSlice';
import { applyInventoryUpdate } from '../redux/slices/medicineSlice';
export default function useSocketNotifications() {
  const dispatch = useDispatch();
  useEffect(() => {
    const socket = connectSocket('main');
    socket.on('notification:new', (n) => dispatch(showToast({ severity: 'warning', message: n.message })));
    socket.on('inventory:update', (payload) => dispatch(applyInventoryUpdate(payload)));
    socket.on('sale:new', (sale) => dispatch(showToast({ severity: 'success', message: `New sale ${sale.invoiceNumber}` })));
    return () => socket.disconnect();
  }, [dispatch]);
}
