import React, { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


// ============================================================
// LOGIN PAGE
// ============================================================

export default function Login() {

  const {
    login,
    isAuthenticated,
    user
  } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();


  // ==========================================================
  // FORM STATE
  // ==========================================================

  const [form, setForm] = useState({
    email: "",
    password: ""
  });


  // ==========================================================
  // UI STATE
  // ==========================================================

  const [error, setError] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);


  // ==========================================================
  // IF ALREADY LOGGED IN
  // ==========================================================

  if (isAuthenticated && user) {

    if (user.role === "HR") {

      return (
        <Navigate
          to="/hr/dashboard"
          replace
        />
      );

    }

    if (user.role === "EMPLOYEE") {

      return (
        <Navigate
          to="/employee/dashboard"
          replace
        />
      );

    }

  }


  // ==========================================================
  // HANDLE INPUT
  // ==========================================================

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    if (error) {
      setError("");
    }

  };


  // ==========================================================
  // HANDLE LOGIN
  // ==========================================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");


    // --------------------------------------------------------
    // VALIDATION
    // --------------------------------------------------------

    if (!form.email.trim()) {

      setError(
        "Please enter your email."
      );

      return;
    }


    if (!form.password) {

      setError(
        "Please enter your password."
      );

      return;
    }


    setLoading(true);


    try {

      // ------------------------------------------------------
      // CALL AUTH CONTEXT
      // ------------------------------------------------------

      const result =
        await login(
          form.email.trim(),
          form.password
        );


      const loggedInUser =
        result.user;


      // ------------------------------------------------------
      // REDIRECT
      // ------------------------------------------------------

      const from =
        location.state?.from?.pathname;


      if (
        loggedInUser.role ===
        "HR"
      ) {

        navigate(
          from || "/hr/dashboard",
          {
            replace: true
          }
        );

      } else if (
        loggedInUser.role ===
        "EMPLOYEE"
      ) {

        navigate(
          from || "/employee/dashboard",
          {
            replace: true
          }
        );

      } else {

        setError(
          "Your account does not have a valid role."
        );

      }


    } catch (error) {

      console.error(
        "Login error:",
        error
      );


      // ------------------------------------------------------
      // BACKEND ERROR MESSAGE
      // ------------------------------------------------------

      let message =
        "Invalid email or password.";


      if (
        error.response?.data
      ) {

        const data =
          error.response.data;


        if (
          typeof data ===
          "string"
        ) {

          message = data;

        } else if (
          data.message
        ) {

          message =
            data.message;

        } else if (
          data.error
        ) {

          message =
            data.error;
        }

      } else if (
        error.request
      ) {

        message =
          "Unable to connect to the HRM backend. Make sure Spring Boot is running on port 8085.";

      } else if (
        error.message
      ) {

        message =
          error.message;
      }


      setError(message);

    } finally {

      setLoading(false);

    }

  };


  // ==========================================================
  // LOGIN PAGE UI
  // ==========================================================

  return (

    <div className="login-page">

      <div className="login-card">


        {/* ==================================================
            HEADER
            ================================================== */}

        <div className="login-header">

          <h1>
            HRM System
          </h1>

          <p>
            Employee & HR Management
          </p>

        </div>


        {/* ==================================================
            ERROR
            ================================================== */}

        {error && (

          <div
            className="alert error"
            role="alert"
          >

            {error}

          </div>

        )}


        {/* ==================================================
            LOGIN FORM
            ================================================== */}

        <form
          onSubmit={handleSubmit}
          className="login-form"
        >


          {/* =================================================
              EMAIL
              ================================================= */}

          <div className="field">

            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              disabled={loading}
              required
            />

          </div>


          {/* =================================================
              PASSWORD
              ================================================= */}

          <div className="field">

            <label htmlFor="password">
              Password
            </label>

            <div className="password-wrapper">

              <input
                id="password"
                name="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                disabled={loading}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                disabled={loading}
              >

                {showPassword
                  ? "Hide"
                  : "Show"}

              </button>

            </div>

          </div>


          {/* =================================================
              LOGIN BUTTON
              ================================================= */}

          <button
            type="submit"
            className="btn btn-primary login-button"
            disabled={loading}
          >

            {loading
              ? "Signing in..."
              : "Login"}

          </button>

        </form>


        {/* ==================================================
            DEMO INFORMATION
            ================================================== */}

        <div className="login-info">

          <p>
            Use your HRM account credentials
            to continue.
          </p>

        </div>


      </div>

    </div>

  );

}