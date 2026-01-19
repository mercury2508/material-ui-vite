import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  count: 0,
  isDisable: false,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increase(state) {
      state.count += 1;
    },
    reset(state) {
      state.count = 0;
    },
    toggleDisable(state) {
      if (state.isDisable) {
        state.isDisable = false;
        state.count += 1;
      } else {
        state.isDisable = true;
      }
    },
  },
});

export const { increase, reset, toggleDisable } = counterSlice.actions;
export default counterSlice.reducer;
