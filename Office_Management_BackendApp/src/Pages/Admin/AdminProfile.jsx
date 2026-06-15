import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../../Redux/employeeSlice";

import { HiOutlineCamera } from "react-icons/hi2";
import { FaUserEdit } from "react-icons/fa";
import {
    HiCheckCircle,
    HiXCircle,
    HiOutlineEnvelope,
    HiOutlinePhone,
    HiOutlineBriefcase,
    HiOutlineCalendarDays,
    HiOutlineShieldCheck,
} from "react-icons/hi2";

import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";

const AdminProfile = () => {
    const dispatch = useDispatch();
    const fileInputRef = useRef(null);

    const userRole =
        localStorage.getItem("role")?.toUpperCase() || "GUEST";

    const loggedUserId = Number(localStorage.getItem("userId"));

    const employees = useSelector((state) => state.employees.list);
    const loading = useSelector((state) => state.employees.loading);

    const profile = employees?.find(
        (user) => user.id === loggedUserId
    );

    const [previewImage, setPreviewImage] = useState(null);

    useEffect(() => {
        dispatch(fetchEmployees());
    }, [dispatch]);

    // ================= IMAGE HANDLER =================
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const imageUrl = URL.createObjectURL(file);
        setPreviewImage(imageUrl);

        // 👉 TODO: dispatch upload API here
        // dispatch(uploadProfileImage({ userId: loggedUserId, file }));
    };

    if (loading) {
        return <h4 className="p-4">Loading Profile...</h4>;
    }

    if (!profile) {
        return <h4 className="p-4">User Not Found</h4>;
    }

    // ================= IMAGE FIX =================
    const getImageSrc = () => {
        const img = profile?.profileImage;

        if (img && img !== "null" && img !== "undefined") {
            return `http://localhost:8080${img}`;
        }

        return `https://ui-avatars.com/api/?name=${profile?.name || "User"}`;
    };

    return (
        <div className="app-layout">
            <Sidebar role={userRole} />

            <div className="main-content">
                <Navbar />

                <div className="page-content">

                    <div className="profile-container">

                        {/* ================= PROFILE CARD ================= */}
                        <div className="profile-card">

                            <span className="role-badge">
                                {profile.role}
                            </span>

                            <div
                                className={`status-badge ${profile.active
                                        ? "status-active"
                                        : "status-inactive"
                                    }`}
                            >
                                {profile.active ? (
                                    <>
                                        <HiCheckCircle />
                                        Active
                                    </>
                                ) : (
                                    <>
                                        <HiXCircle />
                                        Inactive
                                    </>
                                )}
                            </div>

                            {/* ================= PROFILE IMAGE ================= */}
                            <div className="profile-avatar-wrapper">

                                <div className="profile-avatar">
                                    <img
                                        src={getImageSrc()}
                                        alt="profile"
                                        className="profile-img"
                                        onError={(e) => {
                                            e.target.src =
                                                `https://ui-avatars.com/api/?name=${profile.name}`;
                                        }}
                                    />
                                </div>

                                <button
                                    className="camera-btn"
                                    onClick={() =>
                                        fileInputRef.current.click()
                                    }
                                >
                                    <HiOutlineCamera />
                                </button>

                                <input
                                    type="file"
                                    hidden
                                    ref={fileInputRef}
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </div>

                            <h2>{profile.name}</h2>
                        </div>

                        {/* ================= DETAILS ================= */}
                        <div className="profile-details">

                            <div className="detail-card">
                                <h4>Personal Info</h4>

                                <div className="info-row">
                                    <HiOutlineEnvelope />
                                    <span>{profile.email}</span>
                                </div>

                                <div className="info-row">
                                    <HiOutlinePhone />
                                    <span>
                                        {profile.contactNumber || "N/A"}
                                    </span>
                                </div>
                            </div>

                            <div className="detail-card">
                                <h4>Employment Info</h4>

                                <div className="info-row">
                                    <HiOutlineBriefcase />
                                    <span>{profile.designation}</span>
                                </div>

                                <div className="info-row">
                                    <HiOutlineCalendarDays />
                                    <span>
                                        {profile.joiningDate
                                            ? new Date(profile.joiningDate).toLocaleDateString("en-GB")
                                            : "N/A"}
                                    </span>
                                </div>

                                <div className="info-row">
                                    <HiOutlineShieldCheck />
                                    <span>{profile.role}</span>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

                <Footer />
            </div>
        </div>
    );
};

export default AdminProfile;