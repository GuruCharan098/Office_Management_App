import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";


const Attendance = () => {

  const userRole =
    localStorage.getItem("role")?.toUpperCase() ||
    "GUEST";

  return (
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
                  <th>Date</th>
                  <th>Status</th>
                  <th>Edit Actions</th>
                  <th>Delete Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John</td>
                  <td>2026-06-11</td>
                  <td>Present</td>
                  <td>
                    <button className="btn btn-warning btn-sm">Edit</button>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Attendance;