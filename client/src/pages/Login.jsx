import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LogIn } from "lucide-react";
import toast from "react-hot-toast";

import { loginUser } from "../services/auth.service";
import AuthContext from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // ================= LOGIN =================

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await loginUser(data);

      // Save JWT & User
      login(response);

      toast.success(
        response.message || "Login Successful"
      );

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Invalid Email or Password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Logo */}

        <div className="auth-logo">

          <div className="logo-circle">
            👤
          </div>

          <h1>Prosyncly</h1>

          <p>
            Manage Projects, Tasks & Teams
          </p>

        </div>

        {/* Header */}

        <div className="auth-header">

          <h2>Welcome Back </h2>

          <p>
            Sign in to continue to your workspace.
          </p>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="auth-form"
        >

          {/* Email */}

          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <span className="error">
                {errors.email.message}
              </span>
            )}

          </div>

          {/* Password */}

          <div className="input-group">

            <label>Password</label>

            <div className="password-input">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                {...register("password", {
                  required:
                    "Password is required",
                })}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >

                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}

              </button>

            </div>

            {errors.password && (
              <span className="error">
                {errors.password.message}
              </span>
            )}

          </div>

          {/* Options */}

          <div className="login-options">

            <label>

              <input type="checkbox" />

              Remember Me

            </label>

            <Link to="#">
              Forgot Password?
            </Link>

          </div>

          {/* Login Button */}

          <button
            className="primary-btn auth-btn"
            type="submit"
            disabled={loading}
          >

            {loading ? (
              "Signing In..."
            ) : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}

          </button>

        </form>

        {/* Footer */}

        <div className="auth-footer">

          <p>
            Don't have an account?
          </p>

          <Link to="/register">
            Create Account
          </Link>

        </div>

      </div>
    </div>
  );
}