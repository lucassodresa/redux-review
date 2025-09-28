import { createSlice } from "@reduxjs/toolkit";

const employeesSlice = createSlice({
  name: "tasks",
  initialState: [],
  reducers: {
    addEmployee: (state, action) => {
      state.push({
        id: window.crypto.randomUUID(),
        name: action.payload.name,
      });
    },
  },
});

export const { addEmployee } = employeesSlice.actions;
export const employeeReducer = employeesSlice.reducer;
