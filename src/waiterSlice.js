import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  waiters: [],
  totalWageBill: 0,
};

const waiterSlice = createSlice({
  name: "waiters",
  initialState,
  reducers: {
    addWaiter: (state, action) => {
      const { name, customers, mistakes } = action.payload;
      const adjustedCustomers = Math.max(customers - mistakes * 5, 0);
      const wage = adjustedCustomers * 2000 + (customers > 30 ? 10000 : 0);

      state.waiters.push({
        name,
        customers,
        mistakes,
        adjustedCustomers,
        wage,
      });

      state.totalWageBill = state.waiters.reduce(
        (total, w) => total + w.wage,
        0
      );
    },
    reset: (state) => {
      state.waiters = [];
      state.totalWageBill = 0;
    },
  },
});

export const { addWaiter, reset } = waiterSlice.actions;
export default waiterSlice.reducer;
