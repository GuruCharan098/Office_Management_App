import Sidebar from "../../Components/Layouts/Sidebar";
import Footer from "../../Components/Layouts/Footer";
import Navbar from "../../Components/Layouts/Navbar";

const EmployeeDashboard = () => {
    const userRole = localStorage.getItem("role") || "GUEST";
    return (
        <>
            <div className="app-layout">
                <Sidebar role={userRole} />
                <div className="main-content">
                    <Navbar />
                    <div className="page-content">
                        <h2>{userRole === "ADMIN" ? "Admin" : "Employee"} Dashboard</h2>
                        <div className="dashboard-cards">
                            <div className="card">
                                <h3>50</h3>
                                <p>Attendance Days</p>
                            </div>
                            <div className="card">
                                <h3>120</h3>
                                <p>Total Tasks</p>
                            </div>
                            <div className="card">
                                <h3>85</h3>
                                <p>Completed Tasks</p>
                            </div>
                            <div className="card">
                                <h3>15</h3>
                                <p>Pending Leaves</p>
                            </div>
                        </div>
                    </div>
                    <Footer />
                </div>
            </div>

        </>
    )
}
export default EmployeeDashboard;