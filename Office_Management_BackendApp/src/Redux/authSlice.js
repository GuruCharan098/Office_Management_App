import {
    createSlice,
    createAsyncThunk,
} from "@reduxjs/toolkit";

import API from "../api/axiosConfig";

// ================= SIGNUP =================
export const signupUser = createAsyncThunk(
    "auth/register",
    async(userData, { rejectWithValue }) => {
        try {
            const response = await API.post(
                "/auth/register",
                userData
            );

            console.log("Signup Response:", response.data);
            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response ? error.response.data : error.message
            );
        }
    }
);

// ================= LOGIN =================
export const loginUser = createAsyncThunk(
    "auth/login",
    async(loginData, { rejectWithValue }) => {
        try {
            const response = await API.post(
                "/auth/login",
                loginData
            );

            console.log("Login Response:", response.data);
            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response ? error.response.data : error.message
            );
        }
    }
);

// ================= SLICE =================
const authSlice = createSlice({
    name: "auth",

    initialState: {
        user: null,
        userId: null,
        token: null,
        role: null,
        loading: false,
        error: null,
    },

    reducers: {
        logout: (state) => {
            state.user = null;
            state.userId = null;
            state.token = null;
            state.role = null;
            state.error = null;

            localStorage.removeItem("token");
            localStorage.removeItem("role");
            localStorage.removeItem("userId");
            localStorage.removeItem("user");
        },
    },

    extraReducers: (builder) => {
        builder

        // LOGIN PENDING
            .addCase(loginUser.pending, (state) => {
            state.loading = true;
        })

        // LOGIN SUCCESS
        .addCase(loginUser.fulfilled, (state, action) => {
            state.loading = false;

            state.userId = action.payload.userId;
            state.token = action.payload.token;
            state.role = action.payload.role;

            // optional full user object
            state.user = action.payload;

            localStorage.setItem("token", action.payload.token);
            localStorage.setItem("role", action.payload.role);
            localStorage.setItem("userId", action.payload.userId);

            localStorage.setItem(
                "user",
                JSON.stringify(action.payload)
            );
        })

        // LOGIN FAILED
        .addCase(loginUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;