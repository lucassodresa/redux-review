// redux
// import {
//   addTask,
//   completeTask,
//   fecthTodo,
//   removeTask,
// } from "./store-redux/tasks";
// import { store } from "./store-redux/configure-store";

// const unsubscribe = store.subscribe(() => {
//   console.log("Updated", store.getState());
// });

// store.dispatch(addTask("Task 1"));
// store.dispatch(addTask("Task 2"));
// console.log(store.getState());

// store.dispatch(completeTask(2));
// // unsubscribe();

// store.dispatch(removeTask(1));
// store.dispatch(fecthTodo());
// console.log(store.getState());

// redux-toolkit
// import {
//   addTask,
//   completeTask,
//   fecthTodo,
//   removeTask,
// } from "./store-redux-toolkit/tasks";
// import { addEmployee } from "./store-redux-toolkit/employees";
// import { store } from "./store-redux-toolkit/configure-store";

// // tasks
// const unsubscribe = store.subscribe(() => {
//   console.log("Updated", store.getState());
// });

// store.dispatch(addTask({ task: "Task 1" }));
// store.dispatch(addTask({ task: "Task 2" }));
// console.log(store.getState());

// store.dispatch(completeTask({ id: 2 }));
// // unsubscribe();

// store.dispatch(removeTask({ id: 1 }));
// store.dispatch(fecthTodo());
// console.log(store.getState());

// // employees
// store.dispatch(addEmployee({ name: "Lucas" }));
// store.dispatch(addEmployee({ name: "Maria" }));

// console.log(store.getState());

// // middleware error
// store.dispatch({ type: "SHOW_ERROR", payload: { error: "User not found" } });

// Api calls
import axios from "axios";
import { store } from "./store-redux-toolkit/configure-store";
import {
  getTasks,
  fetchTasks,
  loadTasks,
  addNewTask,
  updateCompleted,
  deleteTask,
} from "./store-redux-toolkit/tasks";
import { httpClient } from "./utils/http";
import { apiCallBegan } from "./store-redux-toolkit/api";

// const gettingTaks = async () => {
//   try {
//     const response = await httpClient.get("/tasks");

//     store.dispatch(getTasks({ tasks: response.data }));
//   } catch (error) {
//     store.dispatch({
//       type: "SHOW_ERROR",
//       payload: { error: error.message },
//     });
//   }
// };

// gettingTaks();

// store.dispatch(fetchTasks());

store.dispatch(loadTasks());
// store.dispatch(addNewTask({ task: "New task added in Backend" }));

store.dispatch(updateCompleted({ id: 2, completed: false }));

store.dispatch(deleteTask({ id: 6 }));
store.dispatch(deleteTask({ id: 7 }));
store.dispatch(deleteTask({ id: 8 }));
