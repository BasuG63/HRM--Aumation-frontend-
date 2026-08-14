import client from "./client";


// ============================================================
// AUTH API
// ============================================================

export const authApi = {

  login: (data) =>
    client.post("/api/auth/login", data)

};


// ============================================================
// EMPLOYEE API
// ============================================================

export const employeeApi = {

  // Get logged-in employee profile
  getMyProfile: () =>
    client.get("/api/employee/profile"),

  // Get employee by ID
  getById: (id) =>
    client.get(`/api/employees/${id}`),

  // Alias for getById
  get: (id) =>
    client.get(`/api/employees/${id}`)

};
// ============================================================
// EMPLOYEE SALARY API
// ============================================================

export const employeeSalaryApi = {

  // Get logged-in employee salary/payroll
  getMySalary: () =>
    client.get("/api/employee/payroll/my"),

  // Same endpoint - alternative method name
  getMyPayroll: () =>
    client.get("/api/employee/payroll/my"),

  // Get current salary by employee ID
  current: (id) =>
    client.get(`/api/employee/${id}/salary/current`),

  // Alias
  getCurrent: (id) =>
    client.get(`/api/employee/${id}/salary/current`)

};

// ============================================================
// EMPLOYEE DASHBOARD API
// ============================================================

export const dashboardApi = {

  // Employee dashboard
  employeeDashboard: () =>
    client.get("/api/employee/dashboard"),

  // HR dashboard
  hrDashboard: () =>
    client.get("/api/hr/dashboard"),

  // Alias for hrDashboard
  hr: () =>
    client.get("/api/hr/dashboard")

};


// ============================================================
// PAYROLL API
// ============================================================

export const payrollApi = {

  // Employee's payroll
  getMyPayroll: () =>
    client.get("/api/employee/payroll/my"),

  // Alias
  mine: () =>
    client.get("/api/employee/payroll/my"),

  // Employee payroll by ID
  getById: (id) =>
    client.get(`/api/employee/payroll/${id}`),

  // HR - all payroll
  getAll: () =>
    client.get("/api/hr/payroll"),

  // HR - payroll by ID
  getHrPayrollById: (id) =>
    client.get(`/api/hr/payroll/${id}`),

  // Generate/process payroll
  process: (data) =>
    client.post("/api/hr/payroll/process", data),

  // Payslip PDF
  downloadPayslip: (id) =>
    client.get(
      `/api/hr/payroll/${id}/payslip/pdf`,
      {
        responseType: "blob"
      }
    ),

  // Alias
  downloadHrPayslip: (id) =>
    client.get(
      `/api/hr/payroll/${id}/payslip/pdf`,
      {
        responseType: "blob"
      }
    ),

  // Download employee's own payslip
  downloadMyPayslip: (year, month) =>
    client.get(
      `/api/employee/payroll/pdf`,
      {
        params: { year, month },
        responseType: "blob"
      }
    ),

  // Send payslip email
  sendPayslip: (id) =>
    client.post(
      `/api/hr/payroll/${id}/payslip/email`
    )

};
// ============================================================
// LEAVE API
// ============================================================

export const leaveApi = {

  // Apply leave
  apply: (data) =>
    client.post("/api/employee/leave/apply", data),

  // Leave balance
  balance: () =>
    client.get("/api/employee/leave/balance"),

  // My leave applications
  mine: () =>
    client.get("/api/employee/leave/my"),

  // Alias
  myLeaves: () =>
    client.get("/api/employee/leave/my"),

  // Get leave by ID
  getById: (id) =>
    client.get(`/api/employee/leave/${id}`),

  // Get pending leaves (HR only)
  pending: () =>
    client.get("/api/hr/leave/pending"),

  // Approve a leave (HR only)
  approve: (id) =>
    client.post(`/api/hr/leave/${id}/approve`),

  // Reject a leave (HR only)
  reject: (id) =>
    client.post(`/api/hr/leave/${id}/reject`)

};
// ============================================================
// SALARY STRUCTURE API
// ============================================================

export const salaryApi = {

  // Get all salary structures
  getAll: () =>
    client.get(
      "/api/hr/salary-structures"
    ),

  // Alias
  list: () =>
    client.get(
      "/api/hr/salary-structures"
    ),

  // Get salary structure
  getById: (id) =>
    client.get(
      `/api/hr/salary-structures/${id}`
    ),

  // Create salary structure
  create: (data) =>
    client.post(
      "/api/hr/salary-structures",
      data
    ),

  // Update salary structure
  update: (id, data) =>
    client.put(
      `/api/hr/salary-structures/${id}`,
      data
    ),

  // Delete salary structure
  delete: (id) =>
    client.delete(
      `/api/hr/salary-structures/${id}`
    )

};


// ============================================================
// EMAIL LOG API
// ============================================================

export const emailLogApi = {

  // All email logs
  getAll: () =>
    client.get(
      "/api/hr/email-logs"
    ),

  // Alias
  all: () =>
    client.get(
      "/api/hr/email-logs"
    ),

  // Logs for payroll
  getByPayroll: (payrollId) =>
    client.get(
      `/api/hr/email-logs/payroll/${payrollId}`
    ),

  // Sent count
  getSentCount: () =>
    client.get(
      "/api/hr/email-logs/sent/count"
    ),

  // Alias
  sentCount: () =>
    client.get(
      "/api/hr/email-logs/sent/count"
    ),

  // Failed count
  getFailedCount: () =>
    client.get(
      "/api/hr/email-logs/failed/count"
    ),

  // Alias
  failedCount: () =>
    client.get(
      "/api/hr/email-logs/failed/count"
    )

};


// ============================================================
// EXPORT ALL
// ============================================================

export default {

  authApi,

  employeeApi,

  dashboardApi,

  payrollApi,

  leaveApi,

  salaryApi,

  emailLogApi

};
