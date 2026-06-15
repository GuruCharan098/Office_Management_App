import React, { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";

import { fetchEmployees } from "../../Redux/employeeSlice";
import {
  fetchTaskPriorities,
  fetchTasks,
  fetchTaskStatuses,
  createTask,
  addTaskPoint,
} from "../../Redux/taskSlice";

import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";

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

import CreateTaskPopup from "../TaskManagement/CreateTaskPopup";

const Tasks = () => {
  const dispatch = useDispatch();

  const userRole =
    localStorage.getItem("role")?.toUpperCase() || "GUEST";

  const userId = localStorage.getItem("userId");

  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateTask, setShowCreateTask] = useState(false);

  const [selectedRows, setSelectedRows] = useState([]);

  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const [expandedAssigned, setExpandedAssigned] = useState(true);
  // ================= EXPEND/COLLAPSE TABLE =================

  const toggleAssigned = () => {
    setExpandedAssigned((prev) => !prev);
  };

  // ================= EMPLOYEES =================
  const employees = useSelector(
    (state) => state.employees?.list || []
  ).filter((emp) => emp.active);

  // ================= TASKS =================
  const tasks = useSelector((state) => state.tasks?.list || []);

  const taskStatuses = useSelector(
    (state) => state.tasks?.statuses || []
  );

  const taskPriorities = useSelector(
    (state) => state.tasks?.priorities || []
  );

  // ================= FETCH =================
  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchTasks());
    dispatch(fetchTaskStatuses());
    dispatch(fetchTaskPriorities());
  }, [dispatch]);

  // ================= SORT =================
  const handleSort = (key) => {
    let direction = "asc";

    if (
      sortConfig.key === key &&
      sortConfig.direction === "asc"
    ) {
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
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(
        filteredTasks.map((emp) => emp.id)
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
  // ================= FILTER + SORT TASKS =================
  const filteredTasks = useMemo(() => {
    let data = [...(tasks || [])];

    // SEARCH
    if (searchTerm) {
      data = data.filter((task) =>
        Object.values(task || {})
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

        if (
          ["startDate", "endDate", "createdDate"].includes(
            sortConfig.key
          )
        ) {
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
  }, [tasks, searchTerm, sortConfig]);

  // ================= CREATE TASK =================
  const handleCreateTask = async (taskData) => {
    try {
      const payload = {
        ...taskData,
        assignedUser: taskData.assignedUserId
          ? { id: Number(taskData.assignedUserId) }
          : null,
        createdBy: userId
          ? { id: Number(userId) }
          : null,
      };

      const resultAction = await dispatch(createTask(payload));
      const createdTask = resultAction.payload;

      if (!createdTask?.id) return;

      const taskId = createdTask.id;

      if (Array.isArray(taskData.taskPoints)) {
        for (const point of taskData.taskPoints) {
          if (point?.pointTitle?.trim()) {
            await dispatch(
              addTaskPoint({
                taskId,
                pointData: point,
              })
            );
          }
        }
      }

      dispatch(fetchTasks());
      setShowCreateTask(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="app-layout">
        <Sidebar role={userRole} />

        <div className="main-content">
          <Navbar />
          <div className="page-content">

            {/* HEADER */}
            <div className="global-header">
              <div className="search-container">
                <FiSearch className="search-icon" />
                <input
                  className="form-control"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                />
              </div>

              <button
                className="btn btn-primary add-btn"
                onClick={() => setShowCreateTask(true)}
              >
                Create Task
              </button>
            </div>

            <div className="global-section">
              <div className="global-section-header" onClick={toggleAssigned}>
                <span className="arrow">
                  {expandedAssigned ? (
                    <FiChevronDown />
                  ) : (
                    <FiChevronRight />
                  )}
                </span>
                <h3>
                  Assigned Tasks
                </h3>
              </div>
              {expandedAssigned && <div className="table-responsive">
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
          </div>
          <Footer />
        </div>
      </div>

      <CreateTaskPopup
        show={showCreateTask}
        handleClose={() => setShowCreateTask(false)}
        handleCreateTask={handleCreateTask}
        employees={employees}
        priorities={taskPriorities}
        statuses={taskStatuses}
      />
    </>
  );
};

export default Tasks;