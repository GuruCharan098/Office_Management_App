import React from "react";
import ReactDOM from "react-dom/client";

import OfficeManagementApplication from "./OfficeManagementApplication";
import "../src/assets/CStyleSheet/login.css";
import "../src/assets/CStyleSheet/signup.css";
import "../src/assets/CStyleSheet/navbar.css";
import "../src/assets/CStyleSheet/adminProfile.css";
import "../src/assets/CStyleSheet/sidebar.css";
import "../src/assets/CStyleSheet/adminDashboard.css";
import "../src/assets/CStyleSheet/footer.css";
import "../src/assets/CStyleSheet/employee.css";
import "../src/assets/CStyleSheet/task.css"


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