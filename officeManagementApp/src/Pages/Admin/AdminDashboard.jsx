import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";


const AdminDashboard = () => {

    const userRole =
        localStorage.getItem("role")?.toUpperCase() ||
        "GUEST";

    return (
        <div className="app-layout">
            <Sidebar role={userRole} />
            <div className="main-content">
                <Navbar />
                <div className="page-content">
                    <div className="dashboard-cards">

                        <div className="dashboard-card">
                            <h3>50</h3>
                            <p>Total Employees</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>120</h3>
                            <p>Total Tasks</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>85</h3>
                            <p>Completed Tasks</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>15</h3>
                            <p>Pending Leaves</p>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default AdminDashboard;