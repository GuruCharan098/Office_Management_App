// src/Pages/Admin/Leaves.jsx

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";

import {
  fetchLeaves,
  approveLeave,
  rejectLeave,
  createLeave,
} from "../../Redux/leaveSlice";

import ApplyLeaves from "../LeaveManagement/ApplyLeaves";

import {
  FiSearch,
  FiChevronDown,
  FiChevronRight,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

const Leaves = () => {
  const dispatch = useDispatch();

  const userRole =
    localStorage.getItem("role")?.toUpperCase() || "GUEST";

  // ================= STATES (MISSING FIXED) =================
  const [searchTerm, setSearchTerm] = useState("");
  const [showApplyLeave, setShowApplyLeave] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [expandedLeaves, setExpandedLeaves] = useState(true);

  // ================= REDUX =================
  const leaves = useSelector((state) => state.leaves?.list || []);

  useEffect(() => {
    dispatch(fetchLeaves());
  }, [dispatch]);

  // ================= APPLY =================
  const handleApplyLeave = async (leaveData) => {
    await dispatch(createLeave(leaveData));
    dispatch(fetchLeaves());
  };

  // ================= APPROVE / REJECT =================
  const handleApprove = async (id) => {
    await dispatch(approveLeave(id));
    dispatch(fetchLeaves());
  };

  const handleReject = async (id) => {
    await dispatch(rejectLeave(id));
    dispatch(fetchLeaves());
  };

  // ================= TOGGLE =================
  const toggleLeaves = () => {
    setExpandedLeaves((prev) => !prev);
  };

  // ================= FILTER =================
  const filteredLeaves = leaves.filter((leave) =>
    Object.values(leave)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // ================= SELECT ALL =================
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(filteredLeaves.map((l) => l.id));
    } else {
      setSelectedRows([]);
    }
  };

  // ================= SELECT ROW =================
  const handleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <>
      <div className="app-layout">
        <Sidebar role={userRole} />

        <div className="main-content">
          <Navbar />

          <div className="page-content">

            {/* ================= SAME HTML HEADER ================= */}
            <div className="global-header">
              <div className="search-container">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search Leaves..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <button
                className="btn btn-primary add-btn"
                onClick={() => setShowApplyLeave(true)}
              >
                Add Leave
              </button>
            </div>

            {/* ================= SAME SECTION UI ================= */}
            <div className="global-section">

              <div
                className="global-section-header"
                onClick={toggleLeaves}
              >
                <span className="arrow">
                  {expandedLeaves ? (
                    <FiChevronDown />
                  ) : (
                    <FiChevronRight />
                  )}
                </span>

                <h3>Leaves Details</h3>
              </div>

              {expandedLeaves && (
                <div className="table-responsive">

                  {/* ================= SAME TABLE CLASS ================= */}
                  <table className="table table-hover global-table">

                    <thead>
                      <tr>
                        <th className="checkbox-column">
                          <div className="th-content">
                            <input
                              type="checkbox"
                              checked={
                                filteredLeaves.length > 0 &&
                                selectedRows.length === filteredLeaves.length
                              }
                              onChange={handleSelectAll}
                            />
                            <span>All</span>
                          </div>
                        </th>

                        <th>ID</th>
                        <th>Employee</th>
                        <th>Leave Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Status</th>
                        <th className="action-column">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredLeaves.length > 0 ? (
                        filteredLeaves.map((leave) => (
                          <tr key={leave.id}>

                            <td>
                              <input
                                type="checkbox"
                                checked={selectedRows.includes(leave.id)}
                                onChange={() => handleSelectRow(leave.id)}
                              />
                            </td>

                            <td>{leave.id}</td>
                            <td>{leave.employeeName}</td>
                            <td>{leave.leaveType}</td>
                            <td>{leave.startDate}</td>
                            <td>{leave.endDate}</td>
                            <td>{leave.status}</td>

                            <td>
                              {leave.status === "PENDING" && (
                                <>
                                  <button
                                    className="action-btn edit-btn"
                                    onClick={() =>
                                      handleApprove(leave.id)
                                    }
                                  >
                                    Approve
                                  </button>

                                  <button
                                    className="action-btn delete-btn"
                                    onClick={() =>
                                      handleReject(leave.id)
                                    }
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                            </td>

                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8" className="text-center">
                            No Leaves Found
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

      <ApplyLeaves
        show={showApplyLeave}
        handleClose={() => setShowApplyLeave(false)}
        handleApplyLeave={handleApplyLeave}
      />
    </>
  );
};

export default Leaves;