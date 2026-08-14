import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "./Layout";


// ============================================================
// PROTECTED ROUTE
// ============================================================

export default function ProtectedRoute({
  allowedRoles = []
}) {

  const {
    user,
    loading,
    isAuthenticated
  } = useAuth();

  const location =
    useLocation();


  // ==========================================================
  // AUTH LOADING
  // ==========================================================

  if (loading) {

    return (
      <div className="page-loading">
        Checking authentication...
      </div>
    );

  }


  // ==========================================================
  // NOT LOGGED IN
  // ==========================================================

  if (!isAuthenticated || !user) {

    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location
        }}
      />
    );

  }


  // ==========================================================
  // ROLE CHECK
  // ==========================================================

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {

    // --------------------------------------------------------
    // Employee trying to access HR page
    // --------------------------------------------------------

    if (user.role === "EMPLOYEE") {

      return (
        <Navigate
          to="/employee"
          replace
        />
      );

    }


    // --------------------------------------------------------
    // HR trying to access Employee page
    // --------------------------------------------------------

    if (user.role === "HR") {

      return (
        <Navigate
          to="/hr"
          replace
        />
      );

    }


    // --------------------------------------------------------
    // Unknown role
    // --------------------------------------------------------

    return (
      <Navigate
        to="/login"
        replace
      />
    );

  }


  // ==========================================================
  // ACCESS GRANTED
  // ==========================================================

  return (
    <Layout>
      <Outlet />
    </Layout>
  );

}