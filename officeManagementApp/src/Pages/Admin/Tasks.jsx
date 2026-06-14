import React, { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  fetchEmployees,
} from "../../Redux/employeeSlice";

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

import { FiSearch } from "react-icons/fi";
import CreateTaskPopup from "../TaskManagement/CreateTaskPopup";

const Tasks = () => {
  const dispatch = useDispatch();

  const userRole =
    localStorage.getItem("role")?.toUpperCase() || "GUEST";

  const userId = localStorage.getItem("userId");

  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateTask, setShowCreateTask] = useState(false);

  // ================= EMPLOYEES =================
  const employees = useSelector(
    (state) => state.employees?.list || []
  ).filter((emp) => emp.role === "EMPLOYEE" && emp.active);

  // ================= TASKS =================
  const tasks = useSelector((state) => state.tasks?.list || []);

  const taskStatuses = useSelector((state) => state.tasks?.statuses || []);
  const taskPriorities = useSelector((state) => state.tasks?.priorities || []);

  // ================= FETCH DATA =================
  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchTasks());
    dispatch(fetchTaskStatuses());
    dispatch(fetchTaskPriorities());
  }, [dispatch]);

  // ================= FILTER TASKS =================
  const filteredTasks = useMemo(() => {
    if (!searchTerm) return tasks;

    return tasks.filter((task) =>
      Object.values(task || {})
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [tasks, searchTerm]);

  // ================= MODAL HANDLERS =================
  const openCreateTaskModal = () => setShowCreateTask(true);
  const closeCreateTaskModal = () => setShowCreateTask(false);

  // ================= CREATE TASK =================
  const handleCreateTask = async (taskData) => {
    try {
      console.log("Task Data:", taskData);

      const payload = {
        ...taskData,

        assignedUser: taskData.assignedUserId
          ? { id: Number(taskData.assignedUserId) }
          : null,

        createdBy: userId ? { id: Number(userId) } : null,
      };

      const resultAction = await dispatch(createTask(payload));
      const createdTask = resultAction.payload;

      if (!createdTask?.id) {
        throw new Error("Task creation failed");
      }

      const taskId = createdTask.id;

      // ================= TASK POINTS =================
      if (taskData.taskPoints?.length > 0) {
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

      // Refresh tasks
      dispatch(fetchTasks());

      setShowCreateTask(false);
    } catch (error) {
      console.error("Error creating task:", error);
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
            <div className="task-header">

              <div className="search-container">
                <FiSearch className="search-icon" />

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <button
                className="btn btn-primary add-btn"
                onClick={openCreateTaskModal}
              >
                Create Task
              </button>

            </div>

            {/* TABLE */}
            <div className="table-responsive">
              <table className="table table-hover task-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Assigned To</th>
                    <th>Start Date</th>
                    <th>End Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTasks.length > 0 ? (
                    filteredTasks.map((task) => (
                      <tr key={task.id}>
                        <td>{task.id}</td>
                        <td>{task.title}</td>
                        <td>{task.priority}</td>
                        <td>{task.status}</td>

                        <td>
                          {task.assignedUserName ||
                            task.assignedUser?.name}
                        </td>

                        <td>{task.startDate}</td>
                        <td>{task.endDate}</td>

                        <td>
                          <button className="btn btn-sm btn-warning">
                            Edit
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
            </div>

          </div>

          <Footer />
        </div>
      </div>

      {/* POPUP */}
      <CreateTaskPopup
        show={showCreateTask}
        handleClose={closeCreateTaskModal}
        handleCreateTask={handleCreateTask}
        employees={employees}
        priorities={taskPriorities}
        statuses={taskStatuses}
      />
    </>
  );
};

export default Tasks;