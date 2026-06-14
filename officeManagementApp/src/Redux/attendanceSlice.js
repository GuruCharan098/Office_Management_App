// src/redux/attendanceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axiosConfig";

export const fetchAttendance = createAsyncThunk("att/fetch", async() => {
    const res = await API.get("/attendance");
    return res.data;
});

export const markAttendance = createAsyncThunk("att/mark", async(data) => {
    const res = await API.post("/attendance", data);
    return res.data;
});

const attendanceSlice = createSlice({
    name: "attendance",
    initialState: { list: [] },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchAttendance.fulfilled, (state, action) => {
            state.list = action.payload;
        });
    },
});

export default attendanceSlice.reducer;