import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import toast from "react-hot-toast";

import { registerUser } from "../services/auth.service";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // ================= REGISTER =================

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await registerUser(data);

      toast.success(
        response.message || "Registration Successful"
      );

      navigate("/login");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to register"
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

            📋

          </div>

          <h1>TaskHub</h1>

          <p>
            Create your workspace and start managing projects.
          </p>

        </div>

        {/* Header */}

        <div className="auth-header">

          <h2>Create Account 🚀</h2>

          <p>
            Join TaskHub and collaborate with your team.
          </p>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="auth-form"
        >

          {/* First Name */}

          <div className="input-group">

            <label>First Name</label>

            <input
              type="text"
              placeholder="Enter first name"
              {...register("firstName", {
                required: "First Name is required",
              })}
            />

            {errors.firstName && (
              <span className="error">
                {errors.firstName.message}
              </span>
            )}

          </div>

          {/* Last Name */}

          <div className="input-group">

            <label>Last Name</label>

            <input
              type="text"
              placeholder="Enter last name"
              {...register("lastName", {
                required: "Last Name is required",
              })}
            />

            {errors.lastName && (
              <span className="error">
                {errors.lastName.message}
              </span>
            )}

          </div>

          {/* Username */}

          <div className="input-group">

            <label>Username</label>

            <input
              type="text"
              placeholder="Choose username"
              {...register("username", {
                required: "Username is required",
              })}
            />

            {errors.username && (
              <span className="error">
                {errors.username.message}
              </span>
            )}

          </div>

          {/* Email */}

          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter email"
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
                placeholder="Create password"
                {...register("password", {
                  required:
                    "Password is required",
                  minLength: {
                    value: 6,
                    message:
                      "Password must be at least 6 characters",
                  },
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

          {/* Register Button */}

          <button
            type="submit"
            className="primary-btn auth-btn"
            disabled={loading}
          >

            {loading ? (
              "Creating Account..."
            ) : (
              <>
                <UserPlus size={18} />
                Create Account
              </>
            )}

          </button>

        </form>

        {/* Footer */}

        <div className="auth-footer">

          <p>
            Already have an account?
          </p>

          <Link to="/login">
            Sign In
          </Link>

        </div>

      </div>

    </div>
  );
}