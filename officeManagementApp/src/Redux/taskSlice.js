// src/Redux/taskSlice.js

import {
    createSlice,
    createAsyncThunk,
} from "@reduxjs/toolkit";

import API from "../api/axiosConfig";

// ============================================
// TASK APIs
// ============================================

export const fetchTaskStatuses = createAsyncThunk(
    "tasks/fetchStatuses",
    async() => {
        const res = await API.get("/tasks/statuses");
        return res.data;
    }
);

export const fetchTaskPriorities = createAsyncThunk(
    "tasks/fetchPriorities",
    async() => {
        const res = await API.get("/tasks/priorities");
        return res.data;
    }
);

// GET ALL TASKS
export const fetchTasks = createAsyncThunk(
    "tasks/fetchTasks",
    async(_, { rejectWithValue }) => {
        try {
            const res = await API.get("/tasks");
            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

// CREATE TASK
export const createTask = createAsyncThunk(
    "tasks/createTask",
    async(taskData, { rejectWithValue }) => {
        try {
            const res = await API.post(
                "/tasks",
                taskData
            );
            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

// UPDATE TASK
export const updateTask = createAsyncThunk(
    "tasks/updateTask",
    async(taskData, { rejectWithValue }) => {
        try {
            const res = await API.put(
                `/tasks/${taskData.id}`,
                taskData
            );

            return res.data;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

// DELETE TASK
export const deleteTask = createAsyncThunk(
    "tasks/deleteTask",
    async(id, { rejectWithValue }) => {
        try {
            await API.delete(`/tasks/${id}`);
            return id;
        } catch (err) {
            return rejectWithValue(
                err.response ? err.response.data : err.message
            );
        }
    }
);

// ============================================
// TASK POINT APIs
// ============================================

// GET TASK POINTS
export const fetchTaskPoints =
    createAsyncThunk(
        "tasks/fetchTaskPoints",
        async(taskId, { rejectWithValue }) => {
            try {
                const res = await API.get(
                    `/task-points/task/${taskId}`
                );

                return {
                    taskId,
                    points: res.data,
                };
            } catch (err) {
                return rejectWithValue(
                    err.response ? err.response.data : err.message
                );
            }
        }
    );

// ADD TASK POINT
export const addTaskPoint =
    createAsyncThunk(
        "tasks/addTaskPoint",
        async({ taskId, pointData }, { rejectWithValue }) => {
            try {
                const res = await API.post(
                    `/task-points/task/${taskId}`,
                    pointData
                );

                return {
                    taskId,
                    point: res.data,
                };
            } catch (err) {
                return rejectWithValue(
                    err.response ? err.response.data : err.message
                );
            }
        }
    );

// UPDATE TASK POINT
export const updateTaskPoint =
    createAsyncThunk(
        "tasks/updateTaskPoint",
        async({ pointId, pointData }, { rejectWithValue }) => {
            try {
                const res = await API.put(
                    `/task-points/${pointId}`,
                    pointData
                );

                return res.data;
            } catch (err) {
                return rejectWithValue(
                    err.response ? err.response.data : err.message
                );
            }
        }
    );

// DELETE TASK POINT
export const deleteTaskPoint =
    createAsyncThunk(
        "tasks/deleteTaskPoint",
        async({ taskId, pointId }, { rejectWithValue }) => {
            try {
                await API.delete(
                    `/task-points/${pointId}`
                );

                return {
                    taskId,
                    pointId,
                };
            } catch (err) {
                return rejectWithValue(
                    err.response ? err.response.data : err.message
                );
            }
        }
    );

// ============================================
// SLICE
// ============================================

const taskSlice = createSlice({
    name: "tasks",

    initialState: {
        list: [],
        statuses: [],
        priorities: [],
        loading: false,
        error: null,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder

        // ================ ENUM VALUES =================
            .addCase(
            fetchTaskStatuses.fulfilled,
            (state, action) => {
                state.statuses = action.payload;
            }
        )

        .addCase(
            fetchTaskPriorities.fulfilled,
            (state, action) => {
                state.priorities = action.payload;
            }
        )

        // ================= FETCH TASKS =================

        .addCase(fetchTasks.pending, (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(
            fetchTasks.fulfilled,
            (state, action) => {
                state.loading = false;
                state.list = action.payload;
            }
        )

        .addCase(
            fetchTasks.rejected,
            (state, action) => {
                state.loading = false;
                state.error = action.payload;
            }
        )

        // ================= CREATE TASK =================

        .addCase(
            createTask.fulfilled,
            (state, action) => {
                state.list.push(action.payload);
            }
        )

        // ================= UPDATE TASK =================

        .addCase(
            updateTask.fulfilled,
            (state, action) => {
                const index =
                    state.list.findIndex(
                        (task) =>
                        task.id ===
                        action.payload.id
                    );

                if (index !== -1) {
                    state.list[index] =
                        action.payload;
                }
            }
        )

        // ================= DELETE TASK =================

        .addCase(
            deleteTask.fulfilled,
            (state, action) => {
                state.list = state.list.filter(
                    (task) =>
                    task.id !== action.payload
                );
            }
        )

        // ================= FETCH TASK POINTS =================

        .addCase(
            fetchTaskPoints.fulfilled,
            (state, action) => {
                const task =
                    state.list.find(
                        (t) =>
                        t.id ===
                        action.payload.taskId
                    );

                if (task) {
                    task.taskPoints =
                        action.payload.points;
                }
            }
        )

        // ================= ADD TASK POINT =================

        .addCase(
            addTaskPoint.fulfilled,
            (state, action) => {
                const task =
                    state.list.find(
                        (t) =>
                        t.id ===
                        action.payload.taskId
                    );

                if (task) {
                    if (!task.taskPoints) {
                        task.taskPoints = [];
                    }

                    task.taskPoints.push(
                        action.payload.point
                    );
                }
            }
        )

        // ================= UPDATE TASK POINT =================

        .addCase(
            updateTaskPoint.fulfilled,
            (state, action) => {
                state.list.forEach((task) => {
                    const pointIndex =
                        task.taskPoints.findIndex(
                            (point) =>
                            point.id ===
                            action.payload.id
                        );

                    if (
                        pointIndex !== undefined &&
                        pointIndex >= 0
                    ) {
                        task.taskPoints[
                            pointIndex
                        ] = action.payload;
                    }
                });
            }
        )

        // ================= DELETE TASK POINT =================

        .addCase(
            deleteTaskPoint.fulfilled,
            (state, action) => {
                const task =
                    state.list.find(
                        (t) =>
                        t.id ===
                        action.payload.taskId
                    );

                if (task.taskPoints) {
                    task.taskPoints =
                        task.taskPoints.filter(
                            (point) =>
                            point.id !==
                            action.payload.pointId
                        );
                }
            }
        );
    },
});

export default taskSlice.reducer;