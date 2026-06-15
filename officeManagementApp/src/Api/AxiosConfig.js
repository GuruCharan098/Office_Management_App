// src/api/axiosConfig.js

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const API = axios.create({
    baseURL: "http://localhost:8080/api",
});

// ================= REQUEST INTERCEPTOR =================
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// ================= RESPONSE INTERCEPTOR =================
API.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response.status;

        if (status === 401 || status === 403) {
            toast.error("Session expired! Please login again.");

            // clear storage
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            localStorage.removeItem("userId");

        } else {
            // other errors
            const message =
                error.response.data.message ||
                "Something went wrong!";
            toast.error(message);
        }

        return Promise.reject(error);
    }
);

export default API;