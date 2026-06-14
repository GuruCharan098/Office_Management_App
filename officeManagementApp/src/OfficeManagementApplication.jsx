import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppRoutes from "./routes/AppRoutes";

function OfficeManagementApplication() {
  return (
    <>
      <ToastContainer />
      <AppRoutes />
    </>
  );
}

export default OfficeManagementApplication;