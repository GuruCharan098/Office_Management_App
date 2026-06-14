import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../../Redux/employeeSlice";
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

    const userRole =
        localStorage.getItem("role")?.toUpperCase() ||
        "GUEST";

    const loggedUserId = Number(
        localStorage.getItem("userId")
    );

    const employees = useSelector(
        (state) => state.employees.list
    );

    const loading = useSelector(
        (state) => state.employees.loading
    );

    const profile = employees?.find(
        (user) => user.id === loggedUserId
    );

    useEffect(() => {
        dispatch(fetchEmployees());
    }, [dispatch]);

    if (loading) {
        return (
            <div className="app-layout">
                <Sidebar role={userRole} />
                <div className="main-content">
                    <Navbar />
                    <div className="page-content">
                        <h4>Loading Profile...</h4>
                    </div>
                    <Footer />
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="app-layout">
                <Sidebar role={userRole} />
                <div className="main-content">
                    <Navbar />
                    <div className="page-content">
                        <h4>User Profile Not Found</h4>
                    </div>
                    <Footer />
                </div>
            </div>
        );
    }

    return (
        <div className="app-layout">
            <Sidebar role={userRole} />
            <div className="main-content">
                <Navbar />
                <div className="page-content">
                    <div className="profile-container">
                        <div className="profile-card">
                            <span className="role-badge position-top-left">
                                {profile.role}
                            </span>
                            <div
                                className={`status-badge position-top-right ${profile.active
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
                            <div className="profile-avatar">
                                {profile.name?.charAt(0).toUpperCase()}
                            </div>
                            <h2>{profile.name}</h2>
                        </div>
                        <div className="profile-details">
                            <FaUserEdit />
                            <div className="detail-card">
                                <h4>Personal Information</h4>
                                <span></span>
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
                                <h4>Employment Information</h4>
                                <div className="info-row">
                                    <HiOutlineBriefcase />
                                    <span>
                                        {profile.designation || "N/A"}
                                    </span>
                                </div>
                                <div className="info-row">
                                    <HiOutlineCalendarDays />
                                    <span>
                                        {profile.joiningDate
                                            ? new Date(
                                                profile.joiningDate
                                            ).toLocaleDateString("en-GB")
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