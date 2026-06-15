// src/Redux/leaveSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axiosConfig";

// ================= FETCH ALL =================

export const fetchLeaves = createAsyncThunk(
    "leave/fetchLeaves",
    async() => {
        const response = await API.get("/leaves");
        return response.data;
    }
);

// ================= FETCH BY ID =================

export const fetchLeaveById = createAsyncThunk(
    "leave/fetchLeaveById",
    async(id) => {
        const response = await API.get(`/leaves/${id}`);
        return response.data;
    }
);

// ================= CREATE =================

export const createLeave = createAsyncThunk(
    "leave/createLeave",
    async(leaveData) => {
        const response = await API.post(
            "/leaves",
            leaveData
        );
        return response.data;
    }
);

// ================= UPDATE =================

export const updateLeave = createAsyncThunk(
    "leave/updateLeave",
    async({ id, leaveData }) => {
        const response = await API.put(
            `/leaves/${id}`,
            leaveData
        );
        return response.data;
    }
);

// ================= APPROVE =================

export const approveLeave = createAsyncThunk(
    "leave/approveLeave",
    async(id) => {
        const response = await API.put(
            `/leaves/${id}/approve`
        );
        return response.data;
    }
);

// ================= REJECT =================

export const rejectLeave = createAsyncThunk(
    "leave/rejectLeave",
    async(id) => {
        const response = await API.put(
            `/leaves/${id}/reject`
        );
        return response.data;
    }
);

// ================= DELETE =================

export const deleteLeave = createAsyncThunk(
    "leave/deleteLeave",
    async(id) => {
        await API.delete(`/leaves/${id}`);
        return id;
    }
);

const leaveSlice = createSlice({
    name: "leaves",

    initialState: {
        list: [],
        selectedLeave: null,
        loading: false,
        error: null,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder

        // FETCH ALL
            .addCase(fetchLeaves.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchLeaves.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchLeaves.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

        // FETCH BY ID
        .addCase(fetchLeaveById.fulfilled, (state, action) => {
            state.selectedLeave = action.payload;
        })

        // CREATE
        .addCase(createLeave.fulfilled, (state, action) => {
            state.list.push(action.payload);
        })

        // UPDATE
        .addCase(updateLeave.fulfilled, (state, action) => {
            const index = state.list.findIndex(
                (leave) => leave.id === action.payload.id
            );

            if (index !== -1) {
                state.list[index] = action.payload;
            }
        })

        // APPROVE
        .addCase(approveLeave.fulfilled, (state, action) => {
            const leave = state.list.find(
                (item) => item.id === action.payload.id
            );

            if (leave) {
                leave.status = action.payload.status;
            }
        })

        // REJECT
        .addCase(rejectLeave.fulfilled, (state, action) => {
            const leave = state.list.find(
                (item) => item.id === action.payload.id
            );

            if (leave) {
                leave.status = action.payload.status;
            }
        })

        // DELETE
        .addCase(deleteLeave.fulfilled, (state, action) => {
            state.list = state.list.filter(
                (leave) => leave.id !== action.payload
            );
        });
    },
});

export default leaveSlice.reducer;