import {
  // createAction,
  // createReducer,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import { httpClient } from "../utils/http";
import { apiCallBegan } from "./api";

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

// export const fetchTasks = createAsyncThunk(
//   "fetchTasks",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await httpClient.get("/taskss");

//       return { tasks: response.data };
//     } catch (error) {
//       return rejectWithValue({ error: error.message });
//     }
//   }
// );

export const fecthTodo = () => async (dispatch) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const task = await response.json();
  dispatch(addTask({ task: task.title }));
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    apiRequested: (state, action) => {
      state.loading = true;
    },
    apiRequestFailed: (state, action) => {
      state.loading = false;
    },
    getTasks: (state, action) => {
      // state.tasks = action.payload.tasks;
      // return action.payload.tasks;
      state.tasks = action.payload;
      state.loading = false;
    },
    addTask: (state, action) => {
      // state.tasks.push({
      //   id: window.crypto.randomUUID(),
      //   task: action.payload.task,
      //   completed: false,
      // });

      const { id, task, completed } = action.payload;
      state.tasks.push({
        id,
        task,
        completed,
      });
    },
    removeTask: (state, action) => {
      const taskIndex = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );
      state.tasks.splice(taskIndex, 1);
    },
    completeTask: (state, action) => {
      const taskToBeCompleted = state.tasks.find(
        (task) => task.id === action.payload.id
      );
      taskToBeCompleted.completed = action.payload.completed;
    },
  },
  // extraReducers: (builder) => {
  //   builder
  //     .addCase(fetchTasks.pending, (state, action) => {
  //       state.loading = true;
  //     })
  //     .addCase(fetchTasks.fulfilled, (state, action) => {
  //       state.tasks = action.payload.tasks;
  //       state.loading = false;
  //     })
  //     .addCase(fetchTasks.rejected, (state, action) => {
  //       state.error = action.payload.error;
  //       state.loading = false;
  //     });
  // },
});

export const {
  apiRequested,
  apiRequestFailed,
  getTasks,
  addTask,
  removeTask,
  completeTask,
} = taskSlice.actions;
export const taskReducer = taskSlice.reducer;

const url = "/tasks";

// Action Creators
export const loadTasks = () =>
  apiCallBegan({
    url,
    method: "GET",
    onStart: apiRequested.type,
    onSuccess: getTasks.type,
    onError: apiRequestFailed.type,
  });

export const addNewTask = (data) =>
  apiCallBegan({
    url,
    method: "POST",
    data,
    onStart: apiRequested.type,
    onSuccess: addTask.type,
    onError: apiRequestFailed.type,
  });

export const updateCompleted = (task) =>
  apiCallBegan({
    url: `${url}/${task.id}`,
    method: "PATCH",
    data: task,
    onStart: apiRequested.type,
    onSuccess: completeTask.type,
    onError: apiRequestFailed.type,
  });

export const deleteTask = (task) =>
  apiCallBegan({
    url: `${url}/${task.id}`,
    method: "DELETE",
    onStart: apiRequested.type,
    onSuccess: removeTask.type,
    onError: apiRequestFailed.type,
  });

// // Actions
// export const addTask = createAction("ADD_TASK");
// export const removeTask = createAction("REMOVE_TASK");
// export const completeTask = createAction("COMPLETE_TASK");

// // Reducer
// export const reducer = createReducer([], (builder) => {
//   builder
//     .addCase(addTask.type, (state, action) => {
//       state.push({
//         id: window.crypto.randomUUID(),
//         task: action.payload.task,
//         completed: false,
//       });
//     })
//     .addCase(removeTask.type, (state, action) => {
//       const taskIndex = state.findIndex(
//         (task) => task.id === action.payload.id
//       );
//       state.slice(taskIndex, 1);
//     })
//     .addCase(completeTask.type, (state, action) => {
//       const taskToBeCompleted = state.find(
//         (task) => task.id === action.payload.id
//       );
//       taskToBeCompleted.completed = true;
//     });
// });
