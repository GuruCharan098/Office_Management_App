import React from "react";
import ReactDOM from "react-dom/client";

import OfficeManagementApplication from "./OfficeManagementApplication";
import "../src/assets/AllPagesCss/login.css";
import "../src/assets/AllPagesCss/signup.css";
import "../src/assets/AllPagesCss/navbar.css";
import "../src/assets/AllPagesCss/adminProfile.css";
import "../src/assets/AllPagesCss/sidebar.css";
import "../src/assets/AllPagesCss/adminDashboard.css";
import "../src/assets/AllPagesCss/footer.css";
// import "../src/assets/AllPagesCss/employee.css";
// import "../src/assets/AllPagesCss/task.css"
import "../src/assets/AllPagesCss/globalTable.css"


import { BrowserRouter } from "react-router-dom";

import { Provider } from "react-redux";
import { store } from "./redux/store";


import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <OfficeManagementApplication />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);