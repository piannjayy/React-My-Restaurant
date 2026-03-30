import { configureStore } from '@reduxjs/toolkit';
import detailReducer from './slices/detailSlice';

// Custom middleware ala-ala modul untuk ngetes saja sebelum diteruskan
const detailLoggerMiddleware = () => (next) => (action) => {
  if (action.type === 'detail/fetchDetail/fulfilled') {
    // delay mirip setTimeout di contoh modul
    setTimeout(() => {
      console.log('Middleware 🔥🚀: Data restoran berhasil ditarik lengkap (Action Fulfilled)!', action.payload);
    }, 500);
  }
  return next(action);
};

export const store = configureStore({
  reducer: {
    detail: detailReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(detailLoggerMiddleware),
});
