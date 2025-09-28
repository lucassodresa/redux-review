import { taskReducer } from "./tasks";
import { employeeReducer } from "./employees";
import { configureStore } from "@reduxjs/toolkit";
// import { log } from "./middleware/log";
// import logger from "redux-logger";
import { error } from "./middleware/error";
import { api } from "./middleware/api";

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
    employees: employeeReducer,
  },
  middleware: (getDefaultMiddleware) => [
    ...getDefaultMiddleware(),
    // log,
    // logger,
    api,
    error,
  ],
});
