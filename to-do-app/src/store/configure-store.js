import { taskReducer } from "./tasks";
import { configureStore } from "@reduxjs/toolkit";

import { error } from "./middleware/error";
import { api } from "./middleware/api";

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
  middleware: (getDefaultMiddleware) => [...getDefaultMiddleware(), api, error],
});
