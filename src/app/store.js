import { configureStore } from "@reduxjs/toolkit";
import calcSliceReducer from "../features/calc/calcSlice";
export const store = configureStore({
  reducer: {
    calc: calcSliceReducer,
  },
});
