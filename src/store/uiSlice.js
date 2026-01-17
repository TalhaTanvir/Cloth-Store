import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const { toggleCart, openCart, closeCart } = uiSlice.actions;
export default uiSlice.reducer;
