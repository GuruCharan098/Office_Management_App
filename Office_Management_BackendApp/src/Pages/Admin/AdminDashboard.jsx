// src/Pages/Admin/AdminDashboard.jsx

import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";

import { fetchEmployees } from "../../Redux/employeeSlice";
import { fetchTasks } from "../../Redux/taskSlice";
import { fetchLeaves } from "../../Redux/leaveSlice";

import {
    FaUsers,
    FaTasks,
    FaCheckCircle,
    FaHourglassHalf,
} from "react-icons/fa";
import {
    FiEdit2,
    FiTrash2,
    FiSearch,
    FiChevronDown,
    FiChevronRight
} from "react-icons/fi";

import {
    HiMiniChevronUp,
    HiMiniChevronDown,
    HiMiniArrowsUpDown,
} from "react-icons/hi2";

const AdminDashboard = () => {
    const dispatch = useDispatch();
    const [selectedRows, setSelectedRows] = useState([]);
    const [expandedTasks, setExpandedTasks] = useState(true);
    const [expandedOwnTasks, setExpandedOwnTasks] = useState(true);
    const [expandedEmployee, setExpandedEmployee] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortConfig, setSortConfig] = useState({
        key: null,
        direction: "asc",
    });
    const [selectedCard, setSelectedCard] = useState("employees");
    const userRole = localStorage.getItem("role")?.toUpperCase() || "GUEST";
    const ownId = Number(localStorage.getItem("userId"));

    // ================= FETCH DATA =================
    useEffect(() => {
        dispatch(fetchEmployees());
        dispatch(fetchTasks());
        dispatch(fetchLeaves());
    }, [dispatch]);

    // ================= REDUX DATA =================
    const employees = useSelector(
        (state) => state.employees?.list || []
    );

    const tasks = useSelector(
        (state) => state.tasks?.list || []
    );

    const leaves = useSelector(
        (state) => state.leaves?.list || []
    );

    // ================= COUNTS =================

    const totalEmployees = employees.filter(
        (emp) => emp.role != null
    ).length;

    const ownTasks = tasks.filter(
        (task) => Number(task.assignedUserId) === ownId
    ).length;

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === "COMPLETED"
    ).length;

    const pendingLeaves = leaves.filter(
        (leave) => leave.status === "PENDING"
    ).length;

    // ================= CARD DATA =================

    const dashboardCards = [
        {
            key: "employees",
            title: "Total Employees",
            value: totalEmployees,
            icon: <FaUsers />,
            className: "employee-card",
        },
        {
            key: "ownTasks",
            title: "Own Assigned Tasks",
            value: ownTasks,
            icon: <FaTasks />,
            className: "task-card",
        },
        {
            key: "tasks",
            title: "Total Tasks",
            value: totalTasks,
            icon: <FaTasks />,
            className: "task-card",
        },
        {
            key: "completed",
            title: "Completed Tasks",
            value: completedTasks,
            icon: <FaCheckCircle />,
            className: "completed-card",
        },
        {
            key: "leaves",
            title: "Pending Leaves",
            value: pendingLeaves,
            icon: <FaHourglassHalf />,
            className: "pending-card",
        },
    ];

    // ================= TABLE DATA =================

    const getTableTitle = () => {
        switch (selectedCard) {
            case "employees":
                return "Employees Details";
            case "tasks":
                return "All Tasks";
            case "ownTasks":
                return "Own Assigned Tasks";
            case "completed":
                return "Completed Tasks";
            case "leaves":
                return "Pending Leaves";
            default:
                return "";
        }
    };

    // ================= START EMPLOYEE TABLE FUNCTIONALITY =================


    const filteredEmployees = useMemo(() => {
        let data = [...(employees || [])];

        // Global Search
        if (searchTerm) {
            data = data.filter((emp) =>
                Object.values(emp)
                    .join(" ")
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
            );
        }

        // Sorting
        if (sortConfig.key) {
            data.sort((a, b) => {
                let aValue = a[sortConfig.key];
                let bValue = b[sortConfig.key];

                // Date Sorting
                if (sortConfig.key === "joiningDate") {
                    aValue = new Date(aValue).getTime();
                    bValue = new Date(bValue).getTime();
                }

                // String Sorting
                if (
                    typeof aValue === "string" &&
                    typeof bValue === "string"
                ) {
                    aValue = aValue.toLowerCase();
                    bValue = bValue.toLowerCase();
                }

                if (aValue < bValue) {
                    return sortConfig.direction === "asc"
                        ? -1
                        : 1;
                }

                if (aValue > bValue) {
                    return sortConfig.direction === "asc"
                        ? 1
                        : -1;
                }

                return 0;
            });
        }

        return data;
    }, [employees, searchTerm, sortConfig]);

    const filteredOwnTasks = useMemo(() => {
        let data = [...(ownTasks || [])];

        // Global Search
        if (searchTerm) {
            data = data.filter((emp) =>
                Object.values(emp)
                    .join(" ")
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
            );
        }

        // Sorting
        if (sortConfig.key) {
            data.sort((a, b) => {
                let aValue = a[sortConfig.key];
                let bValue = b[sortConfig.key];

                // Date Sorting
                if (sortConfig.key === "joiningDate") {
                    aValue = new Date(aValue).getTime();
                    bValue = new Date(bValue).getTime();
                }

                // String Sorting
                if (
                    typeof aValue === "string" &&
                    typeof bValue === "string"
                ) {
                    aValue = aValue.toLowerCase();
                    bValue = bValue.toLowerCase();
                }

                if (aValue < bValue) {
                    return sortConfig.direction === "asc"
                        ? -1
                        : 1;
                }

                if (aValue > bValue) {
                    return sortConfig.direction === "asc"
                        ? 1
                        : -1;
                }

                return 0;
            });
        }

        return data;
    }, [ownTasks, searchTerm, sortConfig]);

    const filteredTasks = useMemo(() => {
        let data = [...(tasks || [])];

        // Global Search
        if (searchTerm) {
            data = data.filter((emp) =>
                Object.values(emp)
                    .join(" ")
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
            );
        }

        // Sorting
        if (sortConfig.key) {
            data.sort((a, b) => {
                let aValue = a[sortConfig.key];
                let bValue = b[sortConfig.key];

                // Date Sorting
                if (sortConfig.key === "joiningDate") {
                    aValue = new Date(aValue).getTime();
                    bValue = new Date(bValue).getTime();
                }

                // String Sorting
                if (
                    typeof aValue === "string" &&
                    typeof bValue === "string"
                ) {
                    aValue = aValue.toLowerCase();
                    bValue = bValue.toLowerCase();
                }

                if (aValue < bValue) {
                    return sortConfig.direction === "asc"
                        ? -1
                        : 1;
                }

                if (aValue > bValue) {
                    return sortConfig.direction === "asc"
                        ? 1
                        : -1;
                }

                return 0;
            });
        }

        return data;
    }, [tasks, searchTerm, sortConfig]);

    const toggleEmployee = () => {
        setExpandedEmployee((prev) => !prev);
    };
    const toggleTasks = () => {
        setExpandedTasks((prev) => !prev);
    };
    const toggleOwnTasks = () => {
        setExpandedOwnTasks((prev) => !prev);
    };
    //Common Functions : 
    const handleSort = (key) => {
        let direction = "asc";

        if (
            sortConfig.key === key &&
            sortConfig.direction === "asc"
        ) {
            direction = "desc";
        }

        setSortConfig({
            key,
            direction,
        });
    };

    const getSortIcon = (column) => {
        if (sortConfig.key !== column) {
            return (
                <HiMiniArrowsUpDown
                    className="sort-icon"
                />
            );
        }

        return sortConfig.direction === "asc" ? (
            <HiMiniChevronUp
                className="sort-icon active"
            />
        ) : (
            <HiMiniChevronDown
                className="sort-icon active"
            />
        );
    };
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedRows(
                filteredEmployees.map((emp) => emp.id)
            );
        } else {
            setSelectedRows([]);
        }
    };

    const handleSelectRow = (id) => {
        setSelectedRows((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };
    // ================= END EMPLOYEE TABLE FUNCTIONALITY =================
    return (
        <div className="app-layout">
            <Sidebar role={userRole} />

            <div className="main-content">
                <Navbar />

                <div className="page-content">

                    {/* DASHBOARD CARDS */}
                    <div className="dashboard-cards">
                        {dashboardCards.map((card) => (
                            <div
                                key={card.key}
                                className={`dashboard-card ${card.className}`}
                                onClick={() =>
                                    setSelectedCard(
                                        selectedCard === card.key
                                            ? null
                                            : card.key
                                    )
                                }
                            >
                                <div className="dashboard-card-icon">
                                    {card.icon}
                                </div>

                                <div className="dashboard-card-content">
                                    <h3>{card.value}</h3>
                                    <p>{card.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* EMPLOYEES */}
                    {selectedCard === "employees" && (
                        <div className="global-section">
                            <div className="global-section-header" onClick={toggleEmployee}>
                                <span className="arrow">
                                    {expandedEmployee ? (
                                        <FiChevronDown />
                                    ) : (
                                        <FiChevronRight />
                                    )}
                                </span>
                                <h3>
                                    {getTableTitle()}
                                </h3>
                            </div>
                            {expandedEmployee && <div className="table-responsive">
                                <table className="table table-hover global-table">
                                    <thead>
                                        <tr>
                                            <th className="checkbox-column">
                                                <div className="th-content">
                                                    <input
                                                        type="checkbox"
                                                        checked={
                                                            filteredEmployees.length > 0 &&
                                                            selectedRows.length === filteredEmployees.length
                                                        }
                                                        onChange={handleSelectAll}
                                                    />
                                                    <span>All</span>
                                                </div>
                                            </th>

                                            <th
                                                className="sortable"
                                                onClick={() => handleSort("id")}
                                            >
                                                <div className="th-content">
                                                    <span>ID</span>
                                                    {getSortIcon("id")}
                                                </div>
                                            </th>

                                            <th
                                                className="sortable"
                                                onClick={() => handleSort("name")}
                                            >
                                                <div className="th-content">
                                                    <span>Name</span>
                                                    {getSortIcon("name")}
                                                </div>
                                            </th>

                                            <th
                                                className="sortable"
                                                onClick={() => handleSort("email")}
                                            >
                                                <div className="th-content">
                                                    <span>Email</span>
                                                    {getSortIcon("email")}
                                                </div>
                                            </th>

                                            <th
                                                className="sortable"
                                                onClick={() => handleSort("designation")}
                                            >
                                                <div className="th-content">
                                                    <span>Designation</span>
                                                    {getSortIcon("designation")}
                                                </div>
                                            </th>

                                            <th
                                                className="sortable"
                                                onClick={() => handleSort("joiningDate")}
                                            >
                                                <div className="th-content">
                                                    <span>Joining Date</span>
                                                    {getSortIcon("joiningDate")}
                                                </div>
                                            </th>

                                            <th className="action-column">
                                                <div className="th-content">
                                                    <span>Actions</span>
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredEmployees.length >
                                            0 ? (
                                            filteredEmployees.map(
                                                (emp) => (
                                                    <tr key={emp.id}>
                                                        <td>
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedRows.includes(emp.id)}
                                                                onChange={() => handleSelectRow(emp.id)}
                                                            />
                                                        </td>
                                                        <td>{emp.id}</td>
                                                        <td>{emp.name}</td>
                                                        <td>{emp.email}</td>
                                                        <td>
                                                            {emp.designation}
                                                        </td>
                                                        <td>
                                                            {new Date(emp.joiningDate).toLocaleDateString("en-GB")}
                                                        </td>
                                                        <td>
                                                            <button
                                                                className="action-btn edit-btn"
                                                                onClick={() =>
                                                                    openEditModal(
                                                                        emp
                                                                    )
                                                                }
                                                            >
                                                                <FiEdit2 />
                                                            </button>

                                                            <button
                                                                className="action-btn delete-btn"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        emp.id
                                                                    )
                                                                }
                                                            >
                                                                <FiTrash2 />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan="5"
                                                    className="text-center"
                                                >
                                                    No Employees Found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>}
                        </div>
                    )}

                    {/* ALL TASKS */}
                    {selectedCard === "tasks" && (
                        <div className="global-section">
                            <div className="global-section-header" onClick={toggleTasks}>
                                <span className="arrow">
                                    {expandedTasks ? (
                                        <FiChevronDown />
                                    ) : (
                                        <FiChevronRight />
                                    )}
                                </span>
                                <h3>
                                    {getTableTitle()}
                                </h3>
                            </div>
                            {expandedTasks && <div className="table-responsive">
                                <table className="table table-hover global-table">
                                    <thead>
                                        <tr>
                                            <th className="sortable checkbox-column">
                                                <div className="th-content">
                                                    <input type="checkbox"
                                                        checked={filteredTasks.length > 0 && selectedRows.length === filteredTasks.length}
                                                        onChange={handleSelectAll} />
                                                    <span>All</span> </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("id")} >
                                                <div className="th-content"> <span>ID</span> {getSortIcon("id")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("title")} >
                                                <div className="th-content"> <span>Title</span> {getSortIcon("title")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("priority")} >
                                                <div className="th-content"> <span>Priority</span> {getSortIcon("priority")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("status")} >
                                                <div className="th-content"> <span>Status</span> {getSortIcon("status")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("assignedUserName")} >
                                                <div className="th-content"> <span>Assigned To</span> {getSortIcon("assignedUserName")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("createdByName")} >
                                                <div className="th-content"> <span>Created By</span> {getSortIcon("createdByName")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("startDate")} >
                                                <div className="th-content"> <span>Start Date</span> {getSortIcon("startDate")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("endDate")} >
                                                <div className="th-content"> <span>End Date</span> {getSortIcon("endDate")} </div>
                                            </th>
                                            <th className="sortable action-column">
                                                <div className="th-content"> <span>Actions</span> </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredTasks.length > 0 ? (
                                            filteredTasks.map((task) => (
                                                <tr key={task.id}>
                                                    <td>
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedRows.includes(task.id)}
                                                            onChange={() => handleSelectRow(task.id)}
                                                        />
                                                    </td>
                                                    <td>{task.id}</td>
                                                    <td>{task.title}</td>
                                                    <td>{task.priority}</td>
                                                    <td>{task.status}</td>
                                                    <td>
                                                        {task.assignedUserName}
                                                    </td>
                                                    <td>
                                                        {task.createdByName}
                                                    </td>
                                                    <td>{task.startDate}</td>
                                                    <td>{task.endDate}</td>

                                                    <td>
                                                        <button
                                                            className="action-btn edit-btn"
                                                            onClick={() =>
                                                                openEditModal(
                                                                    task
                                                                )
                                                            }
                                                        >
                                                            <FiEdit2 />
                                                        </button>

                                                        <button
                                                            className="action-btn delete-btn"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    task.id
                                                                )
                                                            }
                                                        >
                                                            <FiTrash2 />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="8" className="text-center">
                                                    No Tasks Found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>}
                        </div>
                    )}

                    {/* OWN TASKS */}
                    {selectedCard === "ownTasks" && (
                        <div className="global-section">
                            <div className="global-section-header" onClick={toggleOwnTasks}>
                                <span className="arrow">
                                    {expandedOwnTasks ? (
                                        <FiChevronDown />
                                    ) : (
                                        <FiChevronRight />
                                    )}
                                </span>
                                <h3>
                                    {getTableTitle()}
                                </h3>
                            </div>
                            {expandedOwnTasks && <div className="table-responsive">
                                <table className="table table-hover global-table">
                                    <thead>
                                        <tr>
                                            <th className="sortable checkbox-column">
                                                <div className="th-content">
                                                    <input type="checkbox"
                                                        checked={filteredOwnTasks.length > 0 && selectedRows.length === filteredOwnTasks.length}
                                                        onChange={handleSelectAll} />
                                                    <span>All</span> </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("id")} >
                                                <div className="th-content"> <span>ID</span> {getSortIcon("id")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("title")} >
                                                <div className="th-content"> <span>Title</span> {getSortIcon("title")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("priority")} >
                                                <div className="th-content"> <span>Priority</span> {getSortIcon("priority")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("status")} >
                                                <div className="th-content"> <span>Status</span> {getSortIcon("status")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("assignedUserName")} >
                                                <div className="th-content"> <span>Assigned To</span> {getSortIcon("assignedUserName")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("createdByName")} >
                                                <div className="th-content"> <span>Created By</span> {getSortIcon("createdByName")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("startDate")} >
                                                <div className="th-content"> <span>Start Date</span> {getSortIcon("startDate")} </div>
                                            </th>
                                            <th className="sortable" onClick={() => handleSort("endDate")} >
                                                <div className="th-content"> <span>End Date</span> {getSortIcon("endDate")} </div>
                                            </th>
                                            <th className="sortable action-column">
                                                <div className="th-content"> <span>Actions</span> </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredOwnTasks.length > 0 ? (
                                            filteredOwnTasks.map((task) => (
                                                <tr key={task.id}>
                                                    <td>
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedRows.includes(task.id)}
                                                            onChange={() => handleSelectRow(task.id)}
                                                        />
                                                    </td>
                                                    <td>{task.id}</td>
                                                    <td>{task.title}</td>
                                                    <td>{task.priority}</td>
                                                    <td>{task.status}</td>
                                                    <td>
                                                        {task.assignedUserName}
                                                    </td>
                                                    <td>
                                                        {task.createdByName}
                                                    </td>
                                                    <td>{task.startDate}</td>
                                                    <td>{task.endDate}</td>

                                                    <td>
                                                        <button
                                                            className="action-btn edit-btn"
                                                            onClick={() =>
                                                                openEditModal(
                                                                    task
                                                                )
                                                            }
                                                        >
                                                            <FiEdit2 />
                                                        </button>

                                                        <button
                                                            className="action-btn delete-btn"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    task.id
                                                                )
                                                            }
                                                        >
                                                            <FiTrash2 />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="8" className="text-center">
                                                    No Tasks Found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>}
                        </div>
                    )}

                    {/* COMPLETED TASKS */}
                    {selectedCard === "completed" && (
                        <div className="dashboard-section">
                            <div className="section-header">
                                <h4>{getTableTitle()}</h4>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Title</th>
                                            <th>Priority</th>
                                            <th>Assigned To</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {tasks
                                            .filter(
                                                (task) =>
                                                    task.status === "COMPLETED"
                                            )
                                            .map((task) => (
                                                <tr key={task.id}>
                                                    <td>{task.id}</td>
                                                    <td>{task.title}</td>
                                                    <td>{task.priority}</td>
                                                    <td>{task.assignedUserName}</td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* PENDING LEAVES */}
                    {selectedCard === "leaves" && (
                        <div className="dashboard-section">
                            <div className="section-header">
                                <h4>{getTableTitle()}</h4>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Employee</th>
                                            <th>Leave Type</th>
                                            <th>Start Date</th>
                                            <th>End Date</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {leaves
                                            .filter(
                                                (leave) =>
                                                    leave.status === "PENDING"
                                            )
                                            .map((leave) => (
                                                <tr key={leave.id}>
                                                    <td>{leave.id}</td>
                                                    <td>{leave.employeeName}</td>
                                                    <td>{leave.leaveType}</td>
                                                    <td>{leave.startDate}</td>
                                                    <td>{leave.endDate}</td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </div>

                <Footer />
            </div>
        </div>
    );
};

export default AdminDashboard;