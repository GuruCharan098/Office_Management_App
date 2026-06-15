// src/redux/employeeSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axiosConfig";

// ================= FETCH ALL =================
export const fetchEmployees = createAsyncThunk(
    "users/fetchEmployees",
    async(_, { rejectWithValue }) => {
        try {
            const res = await API.get("/users");
            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

// ================= CREATE =================
export const addEmployee = createAsyncThunk(
    "users/addEmployee",
    async(employeeData, { rejectWithValue }) => {
        try {
            const res = await API.post("/users", employeeData);
            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

// ================= UPDATE USER =================
export const updateEmployee = createAsyncThunk(
    "users/updateEmployee",
    async(employeeData, { rejectWithValue }) => {
        try {
            const res = await API.put(
                `/users/${employeeData.id}`,
                employeeData
            );
            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

// ================= DELETE =================
export const deleteEmployee = createAsyncThunk(
    "users/deleteEmployee",
    async(id, { rejectWithValue }) => {
        try {
            await API.delete(`/users/${id}`);
            return id;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

//
// =====================================================
// 🟢 NEW: PROFILE IMAGE UPLOAD (MULTIPART FILE)
// =====================================================
export const uploadProfileImage = createAsyncThunk(
    "users/uploadProfileImage",
    async({ userId, file }, { rejectWithValue }) => {
        try {
            const formData = new FormData();
            formData.append("file", file);

            const res = await API.post(
                `/users/${userId}/upload-image`,
                formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            return {
                userId,
                profileImage: res.data,
            };
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

//
// =====================================================
// 🟢 NEW: UPDATE PROFILE IMAGE (URL BASED)
// =====================================================
export const updateProfileImage = createAsyncThunk(
    "users/updateProfileImage",
    async({ userId, profileImage }, { rejectWithValue }) => {
        try {
            const res = await API.put(
                `/users/${userId}/profile-image`, { profileImage }
            );

            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

//
// ================= SLICE =================
const employeeSlice = createSlice({
    name: "users",

    initialState: {
        list: [],
        loading: false,
        error: null,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder

        // ================= FETCH =================
            .addCase(fetchEmployees.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchEmployees.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchEmployees.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

        // ================= CREATE =================
        .addCase(addEmployee.fulfilled, (state, action) => {
            state.list.push(action.payload);
        })

        // ================= UPDATE =================
        .addCase(updateEmployee.fulfilled, (state, action) => {
            const index = state.list.findIndex(
                (emp) => emp.id === action.payload.id
            );

            if (index !== -1) {
                state.list[index] = action.payload;
            }
        })

        // ================= DELETE =================
        .addCase(deleteEmployee.fulfilled, (state, action) => {
            state.list = state.list.filter(
                (emp) => emp.id !== action.payload
            );
        })

        // ================= PROFILE IMAGE UPLOAD =================
        .addCase(uploadProfileImage.fulfilled, (state, action) => {
            const { userId, profileImage } = action.payload;

            const user = state.list.find((u) => u.id === userId);

            if (user) {
                user.profileImage = profileImage;
            }
        })

        // ================= PROFILE IMAGE UPDATE (URL) =================
        .addCase(updateProfileImage.fulfilled, (state, action) => {
            const updatedUser = action.payload;

            const index = state.list.findIndex(
                (u) => u.id === updatedUser.id
            );

            if (index !== -1) {
                state.list[index] = updatedUser;
            }
        });
    },
});

export default employeeSlice.reducer;