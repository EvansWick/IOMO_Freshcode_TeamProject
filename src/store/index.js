import {configureStore} from '@reduxjs/toolkit';
import userAuthSlice from './slices/userAuthSlice.js'; // імпорт твого ред'юсера
import filterPageSlice from './slices/filterPageSlice.js'; // імпорт твого ред'юсера

export const store = configureStore({
  reducer: {
    userAuthSlice: userAuthSlice,
    filterPageSlice: filterPageSlice,
    // сюди додаються інші слайси (наприклад: user: userReducer)
  },
});
