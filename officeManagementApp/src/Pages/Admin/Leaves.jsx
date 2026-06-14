// src/pages/admin/Leaves.jsx
import React from "react";
import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";

const Leaves = () => {
  const userRole =
    localStorage.getItem("role")?.toUpperCase() ||
    "GUEST";
  return (
    <>
      <div className="app-layout">
        <Sidebar role={userRole} />
        <div className="main-content">
          <Navbar />
          <div className="page-content">
            <div className="container mt-4">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>John</td>
                    <td>Medical Leave</td>
                    <td>Pending</td>
                    <td>
                      <button className="btn btn-success btn-sm me-2">Approve</button>
                      <button className="btn btn-danger btn-sm">Reject</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>

  );
};

export default Leaves;