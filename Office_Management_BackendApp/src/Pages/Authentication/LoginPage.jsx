import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { FaSignInAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await dispatch(loginUser(form));

      if (res.payload?.token) {
        localStorage.setItem("token", res.payload.token);
        localStorage.setItem("role", res.payload.role.toUpperCase());
        toast.success(`"${res.payload.role} Login Successfully... "`)
        if (res.payload.role.toUpperCase() === "ADMIN") {
          navigate("/admin/admin-dashboard");
        } else {
          navigate("/employee/employee-dashboard");
        }
      }
    } catch (error) {
      console.error("Login Failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <div className="login-card">

          <div className="login-header">
            <FaSignInAlt className="login-icon" />
            <h2>Welcome Back</h2>
            <p>Office Management System</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter Email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter Password"
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
                required
              />
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "Logging In..." : "Login"}
            </button>

          </form>

          <div className="login-footer">
            <span>Don't have an account?</span>
            <Link to="/signup"> Sign Up</Link>
          </div>

        </div>
      </div>

      <div className="login-right">
        <div className="overlay">
          <h1>OMS Portal</h1>
          <p>
            Manage Employees, Tasks, Attendance,
            Leaves and Reports from one place.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Login;