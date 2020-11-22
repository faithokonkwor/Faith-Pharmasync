import { configureStore } from '@reduxjs/toolkit';
import auth from './slices/authSlice';
import medicines from './slices/medicineSlice';
import sales from './slices/salesSlice';
import ui from './slices/uiSlice';
export default configureStore({ reducer: { auth, medicines, sales, ui } });
