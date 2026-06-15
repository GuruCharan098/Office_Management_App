import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";

import { FiSearch, FiChevronDown, FiChevronRight, FiEdit2, FiTrash2 } from "react-icons/fi";

import {
  HiMiniChevronUp,
  HiMiniChevronDown,
  HiMiniArrowsUpDown,
} from "react-icons/hi2";

import { fetchAttendance } from "../../Redux/attendanceSlice";

const Attendance = () => {
  const dispatch = useDispatch();

  const userRole =
    localStorage.getItem("role")?.toUpperCase() || "GUEST";

  const [searchTerm, setSearchTerm] = useState("");
  const [expandedAttendance, setExpandedAttendance] = useState(true);

  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const toggleAttendance = () => {
    setExpandedAttendance((prev) => !prev);
  };

  // ================= REDUX =================
  const attendance = useSelector(
    (state) => state.attendance?.list || []
  );

  useEffect(() => {
    dispatch(fetchAttendance());
  }, [dispatch]);

  // ================= SORT =================
  const handleSort = (key) => {
    let direction = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    setSortConfig({ key, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig.key !== column) {
      return <HiMiniArrowsUpDown className="sort-icon" />;
    }

    return sortConfig.direction === "asc" ? (
      <HiMiniChevronUp className="sort-icon active" />
    ) : (
      <HiMiniChevronDown className="sort-icon active" />
    );
  };

  // ================= FILTER + SEARCH + SORT =================
  const filteredAttendance = useMemo(() => {
    let data = [...attendance];

    // SEARCH
    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item)
          .join(" ")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    // SORT
    if (sortConfig.key) {
      data.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (sortConfig.key === "attendanceDate") {
          aValue = new Date(aValue).getTime();
          bValue = new Date(bValue).getTime();
        }

        if (
          typeof aValue === "string" &&
          typeof bValue === "string"
        ) {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        if (aValue < bValue)
          return sortConfig.direction === "asc" ? -1 : 1;

        if (aValue > bValue)
          return sortConfig.direction === "asc" ? 1 : -1;

        return 0;
      });
    }

    return data;
  }, [attendance, searchTerm, sortConfig]);

  return (
    <div className="app-layout">
      <Sidebar role={userRole} />

      <div className="main-content">
        <Navbar />

        <div className="page-content">

          {/* ================= HEADER ================= */}
          <div className="global-header">

            <div className="search-container">
              <FiSearch className="search-icon" />
              <input
                className="form-control"
                placeholder="Search attendance..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

          </div>

          {/* ================= TABLE SECTION ================= */}
          <div className="global-section">

            <div
              className="global-section-header"
              onClick={toggleAttendance}
            >
              <span className="arrow">
                {expandedAttendance ? (
                  <FiChevronDown />
                ) : (
                  <FiChevronRight />
                )}
              </span>

              <h3>Attendance Records</h3>
            </div>
            {expandedAttendance && (
              <div className="table-responsive">

                <table className="table table-hover global-table">

                  <thead>
                    <tr>
                      <th
                        onClick={() => handleSort("user")}
                      >
                        <div className="th-content">
                          Employee {getSortIcon("user")}
                        </div>
                      </th>

                      <th
                        onClick={() => handleSort("attendanceDate")}
                      >
                        <div className="th-content">
                          Date {getSortIcon("attendanceDate")}
                        </div>
                      </th>

                      <th
                        onClick={() => handleSort("status")}
                      >
                        <div className="th-content">
                          Status {getSortIcon("status")}
                        </div>
                      </th>

                      <th>Check In</th>
                      <th>Check Out</th>

                      <th
                        onClick={() => handleSort("workingHours")}
                      >
                        <div className="th-content">
                          Hours {getSortIcon("workingHours")}
                        </div>
                      </th>

                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredAttendance.length > 0 ? (
                      filteredAttendance.map((item) => (
                        <tr key={item.id}>

                          <td>{item.user?.name}</td>

                          <td>
                            {item.attendanceDate}
                          </td>

                          <td>
                            <span className={
                              item.status === "PRESENT"
                                ? "text-success"
                                : "text-danger"
                            }>
                              {item.status}
                            </span>
                          </td>

                          <td>
                            {item.checkInTime || "-"}
                          </td>

                          <td>
                            {item.checkOutTime || "-"}
                          </td>

                          <td>
                            {item.workingHours
                              ? item.workingHours.toFixed(2)
                              : "-"}
                          </td>

                          <td>
                            <button className="action-btn edit-btn">
                              <FiEdit2 />
                            </button>

                            <button className="action-btn delete-btn">
                              <FiTrash2 />
                            </button>
                          </td>

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center">
                          No Attendance Found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Attendance;