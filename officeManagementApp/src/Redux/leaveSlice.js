// src/redux/leaveSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axiosConfig";

export const fetchLeaves = createAsyncThunk("leave/fetch", async() => {
    const res = await API.get("/leaves");
    return res.data;
});

export const approveLeave = createAsyncThunk("leave/approve", async(id) => {
    const res = await API.put(`/leaves/approve/${id}`);
    return res.data;
});

export const rejectLeave = createAsyncThunk("leave/reject", async(id) => {
    const res = await API.put(`/leaves/reject/${id}`);
    return res.data;
});

const leaveSlice = createSlice({
    name: "leaves",
    initialState: { list: [] },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchLeaves.fulfilled, (state, action) => {
            state.list = action.payload;
        });
    },
});

export default leaveSlice.reducer;