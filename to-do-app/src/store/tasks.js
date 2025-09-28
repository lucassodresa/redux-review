import { createSlice } from "@reduxjs/toolkit";
import { apiCallBegan } from "./api";

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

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
      state.tasks = action.payload;
      state.loading = false;
    },
    addTask: (state, action) => {
      const { id, task, completed } = action.payload;
      state.tasks.push({
        id,
        task,
        completed,
      });
      state.loading = false;
    },
    removeTask: (state, action) => {
      const taskIndex = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );
      state.tasks.splice(taskIndex, 1);
      state.loading = false;
    },
    completeTask: (state, action) => {
      const taskToBeCompleted = state.tasks.find(
        (task) => task.id === action.payload.id
      );
      taskToBeCompleted.completed = action.payload.completed;
      state.loading = false;
    },
  },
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
