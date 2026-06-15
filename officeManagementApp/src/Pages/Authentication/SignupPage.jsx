import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { signupUser } from "../../redux/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import { toast } from "react-toastify";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "EMPLOYEE",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const result = await dispatch(signupUser(form));

      if (!result.error) {
        toast.success("Account Created Successfully");
        navigate("/login");
      }
    } catch (error) {
      console.error(error);
      alert("Signup Failed");
    }

    setLoading(false);
  };

  return (
    <div className="signup-container">

      {/* Left Side */}
      <div className="signup-left">
        <div className="signup-card">

          <div className="signup-header">
            <FaUserPlus className="signup-icon" />
            <h2>Create Account</h2>
            <p>Office Management System</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
              >
                <option value="EMPLOYEE">Employee</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="signup-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <div className="signup-footer">
            <span>Already have an account?</span>
            <Link to="/login"> Login</Link>
          </div>

        </div>
      </div>

      {/* Right Side */}
      <div className="signup-right">
        <div className="overlay">
          <h1>Welcome to OMS</h1>
          <p>Manage Employees, Attendance, Tasks & Leaves Efficiently</p>
        </div>
      </div>

    </div>
  );
};

export default Signup;