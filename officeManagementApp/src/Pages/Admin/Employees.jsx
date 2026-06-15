import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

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

import {
  fetchEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../../Redux/EmployeeSlice";

import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";

import EditEmployeePopup from "../UserManagement/EditEmployeePopup";
import AddEmployeePopup from "../UserManagement/AddEmployeePopup";


const Employees = () => {
  const dispatch = useDispatch();
  const [selectedRows, setSelectedRows] = useState([]);

  const employees = useSelector((state) =>
    state?.employees?.list?.filter(
      (user) => user.role === "EMPLOYEE"
    ) || []
  );

  const userRole =
    localStorage.getItem("role")?.toUpperCase() ||
    "GUEST";

  const [showEdit, setShowEdit] = useState(false);
  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [showAdd, setShowAdd] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });
  const [expandedEmployee, setExpandedEmployee] = useState(true);

  const toggleEmployee = () => {
    setExpandedEmployee((prev) => !prev);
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

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const openEditModal = (employee) => {
    setSelectedEmployee(employee);
    setShowEdit(true);
  };

  const handleUpdate = (updatedEmployee) => {
    dispatch(updateEmployee(updatedEmployee));
    setShowEdit(false);
  };

  const handleAddEmployee = (employeeData) => {
    dispatch(addEmployee(employeeData));
    setShowAdd(false);
  };

  const handleDelete = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this employee?"
      )
    ) {
      dispatch(deleteEmployee(id));
    }
  };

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

  return (
    <>
      <div className="app-layout">
        <Sidebar role={userRole} />
        <div className="main-content">
          <Navbar />
          <div className="page-content">
            <div className="global-header">
              <div className="search-container">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                />
              </div>
              <button
                className="btn btn-primary add-btn"
                onClick={() => setShowAdd(true)}
              >
                Add Employee
              </button>
            </div>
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
                  Employee Details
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
          </div>

          <Footer />
        </div>
      </div>

      <EditEmployeePopup
        show={showEdit}
        handleClose={() =>
          setShowEdit(false)
        }
        employee={selectedEmployee}
        handleUpdate={handleUpdate}
      />

      <AddEmployeePopup
        show={showAdd}
        handleClose={() =>
          setShowAdd(false)
        }
        handleAddEmployee={
          handleAddEmployee
        }
      />
    </>
  );
};

export default Employees;