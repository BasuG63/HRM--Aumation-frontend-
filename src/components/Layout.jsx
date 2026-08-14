import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isHr = user?.role === "HR" || user?.role === "ADMIN";

  const signOut = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <strong>HRM Auto</strong>
          <span className="role-pill">{user?.role}</span>
        </div>
        <button className="btn btn-secondary" onClick={signOut}>Logout</button>
      </header>

      <div className="body-shell">
        <aside className="sidebar">
          <NavLink to="/dashboard">Dashboard</NavLink>

          {isHr ? (
            <>
              <NavLink to="/hr/salary-structures">Salary Structures</NavLink>
              <NavLink to="/hr/salary-assignment">Assign Salary</NavLink>
              <NavLink to="/hr/payroll">Payroll</NavLink>
              <NavLink to="/hr/leave-approvals">Leave Approvals</NavLink>
              <NavLink to="/hr/email-logs">Email Logs</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/employee/salary">My Salary</NavLink>
              <NavLink to="/employee/apply-leave">Apply Leave</NavLink>
              <NavLink to="/employee/payroll">My Payroll</NavLink>
            </>
          )}
        </aside>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}