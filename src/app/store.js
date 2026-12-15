import { configureStore } from "@reduxjs/toolkit";

import studentReducer from "../features/students/studentSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";

import { attendanceLogger } from "./middleware";

import { loadState, saveState } from "../utils/storage";

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    students: studentReducer,
    attendance: attendanceReducer,
  },

  preloadedState: persistedState,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(attendanceLogger),
});

// Save Redux state in LocalStorage
let saveTimer;

store.subscribe(() => {
  clearTimeout(saveTimer);

  saveTimer = setTimeout(() => {
    saveState(store.getState());
  }, 250);
});