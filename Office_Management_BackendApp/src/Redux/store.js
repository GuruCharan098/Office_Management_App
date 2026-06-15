// src/redux/store.js

import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import employeeReducer from "./employeeSlice";
import taskReducer from "./taskSlice";
import attendanceReducer from "./attendanceSlice";
import leaveReducer from "./leaveSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        employees: employeeReducer,
        tasks: taskReducer,
        attendance: attendanceReducer,
        leaves: leaveReducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});