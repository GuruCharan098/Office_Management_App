import Sidebar from "../../Components/Layouts/Sidebar";
import Navbar from "../../Components/Layouts/Navbar";
import Footer from "../../Components/Layouts/Footer";


const EmployeeProfile = () => {

    const userRole =
        localStorage.getItem("role")?.toUpperCase() ||
        "GUEST";

    return (
        <div className="app-layout">

            <Sidebar role={userRole} />

            <div className="main-content">

                <Navbar />

                <div className="page-content">

                    <h2 className="dashboard-title">
                        {userRole === "ADMIN"
                            ? "Admin"
                            : "Employee"} Profile
                    </h2>
                </div>

                <Footer />

            </div>

        </div>
    );
};

export default EmployeeProfile;