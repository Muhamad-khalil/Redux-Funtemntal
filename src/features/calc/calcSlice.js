import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  result: null,
};

export const calcSlice = createSlice({
  name: "calc",
  initialState,
  reducers: {
    sum: (currentState, action) => {
      currentState.result =
        Number(action.payload.firstNumber) +
        Number(action.payload.secondNumber);
    },
    sub: (currentState, action) => {
      currentState.result =
        action.payload.firstNumber - action.payload.secondNumber;
    },
    mul: (currentState, action) => {
      currentState.result =
        action.payload.firstNumber * action.payload.secondNumber;
    },
    div: (currentState, action) => {
      currentState.result =
        action.payload.firstNumber / action.payload.secondNumber;
    },
  },
});

// Action creators are generated for each case reducer function
export const { sum, sub, div, mul } = calcSlice.actions;

export default calcSlice.reducer;
