import {
  applyMiddleware,
  compose,
  legacy_createStore as createStore,
} from "redux";
import { reducer } from "./tasks";
import { thunk } from "redux-thunk";
import { composeWithDevTools } from "@redux-devtools/extension";

const composeEnhancers = composeWithDevTools({ trace: true });

export const store = createStore(
  reducer,
  composeEnhancers(applyMiddleware(thunk))
);
