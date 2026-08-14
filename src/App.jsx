import React from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes
} from "react-router-dom";

import Login from "./pages/Login";

import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import ApplyLeave from "./pages/employee/ApplyLeave";
import MyPayroll from "./pages/employee/MyPayroll";
import MySalary from "./pages/employee/MySalary";

import HrDashboard from "./pages/hr/HrDashboard";
import Payroll from "./pages/hr/Payroll";
import SalaryStructures from "./pages/hr/SalaryStructures";
import SalaryAssignment from "./pages/hr/SalaryAssignment";
import LeaveApprovals from "./pages/hr/LeaveApprovals";
import EmailLogs from "./pages/hr/EmailLogs";

import ProtectedRoute from "./components/ProtectedRoute";


// ============================================================
// APP
// ============================================================

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ==================================================
            PUBLIC ROUTES
            ================================================== */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* ==================================================
            EMPLOYEE ROUTES
            ================================================== */}

        <Route element={
          <ProtectedRoute
            allowedRoles={["EMPLOYEE"]}
          />
        }>

          <Route
            path="/employee"
            element={
              <Navigate
                to="/employee/dashboard"
                replace
              />
            }
          />

          <Route
            path="/employee/dashboard"
            element={
              <EmployeeDashboard />
            }
          />

          <Route
            path="/employee/apply-leave"
            element={
              <ApplyLeave />
            }
          />

          <Route
            path="/employee/payroll"
            element={
              <MyPayroll />
            }
          />

          <Route
            path="/employee/salary"
            element={
              <MySalary />
            }
          />

        </Route>


        {/* ==================================================
            HR ROUTES
            ================================================== */}

        <Route element={
          <ProtectedRoute
            allowedRoles={["HR"]}
          />
        }>

          <Route
            path="/hr"
            element={
              <Navigate
                to="/hr/dashboard"
                replace
              />
            }
          />

          <Route
            path="/hr/dashboard"
            element={
              <HrDashboard />
            }
          />

          <Route
            path="/hr/payroll"
            element={
              <Payroll />
            }
          />

          <Route
            path="/hr/salary-structures"
            element={
              <SalaryStructures />
            }
          />

          <Route
            path="/hr/salary-assignment"
            element={
              <SalaryAssignment />
            }
          />

          <Route
            path="/hr/leave-approvals"
            element={
              <LeaveApprovals />
            }
          />

          <Route
            path="/hr/email-logs"
            element={
              <EmailLogs />
            }
          />

        </Route>


        {/* ==================================================
            DEFAULT ROUTE
            ================================================== */}

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />


        {/* ==================================================
            404
            ================================================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>

  );
}