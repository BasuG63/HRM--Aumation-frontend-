import client from "./client";
import * as mockEndpoints from "./mockEndpoints";

const useMock = import.meta.env.VITE_USE_MOCK === "true";

// ============================================================
// AUTH API
// ============================================================

export const authApi = useMock ? mockEndpoints.authApi : {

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

  // ===== SALARY STRUCTURES (HR) =====
  
  getSalaryStructures: () =>
    client.get("/api/hr/salary-structures"),

  getSalaryStructureById: (id) =>
    client.get(`/api/hr/salary-structures/${id}`),

  createSalaryStructure: (data) =>
    client.post("/api/hr/salary-structures", data),

  updateSalaryStructure: (id, data) =>
    client.put(`/api/hr/salary-structures/${id}`, data),

  deleteSalaryStructure: (id) =>
    client.delete(`/api/hr/salary-structures/${id}`),

  // ===== EMPLOYEES (HR) =====

  getEmployees: () =>
    client.get("/api/hr/employees"),

  // ===== SALARY ASSIGNMENT (HR) =====

  assignSalary: (data) =>
    client.post("/api/hr/employee-salary/assign", data),

  getCurrentEmployeeSalary: (employeeId) =>
    client.get(`/api/hr/employee-salary/employee/${employeeId}`),

  getSalaryHistory: (employeeId) =>
    client.get(`/api/hr/employee-salary/employee/${employeeId}/history`),

  // ===== EMPLOYEE VIEW (EMPLOYEE) =====

  getMySalary: () =>
    client.get("/api/employee/salary"),

  getMyPayroll: () =>
    client.get("/api/employee/payroll/my"),

  // Old aliases - keep for backward compatibility
  current: (id) =>
    client.get(`/api/employee/${id}/salary/current`),

  getCurrent: (id) =>
    client.get(`/api/employee/${id}/salary/current`)

};

// ============================================================
// DASHBOARD API
// ============================================================

export const dashboardApi = useMock ? {
  getHrDashboard: () => mockEndpoints.dashboardApi.hr(),
  getEmployeeCount: () => mockEndpoints.dashboardApi.hr(),
  getPayroll: () => mockEndpoints.payroll.forMonth(),
  getProcessedPayrollCount: () => mockEndpoints.dashboardApi.hr(),
  getPendingPayrollCount: () => mockEndpoints.dashboardApi.hr(),
  getSentEmailCount: () => mockEndpoints.emailLogs.sentCount(),
  getFailedEmailCount: () => mockEndpoints.emailLogs.failedCount(),
  getEmailLogs: () => mockEndpoints.emailLogs.all(),
  getLeaves: () => mockEndpoints.hr.pendingLeaves(),
  getSalaryStructures: () => mockEndpoints.salary.list(),
  employeeDashboard: () => mockEndpoints.dashboardApi.hr(),
  hrDashboard: () => mockEndpoints.dashboardApi.hr(),
  hr: () => mockEndpoints.dashboardApi.hr()
} : {

  // Get HR dashboard summary
  getHrDashboard: () =>
    client.get("/api/hr/dashboard"),

  // Get total employees count
  getEmployeeCount: () =>
    client.get("/api/hr/employees/count"),

  // Get all payroll records
  getPayroll: () =>
    client.get("/api/hr/payroll"),

  // Get processed payroll count
  getProcessedPayrollCount: () =>
    client.get("/api/hr/payroll/count/processed"),

  // Get pending payroll count
  getPendingPayrollCount: () =>
    client.get("/api/hr/payroll/count/pending"),

  // Get sent email count
  getSentEmailCount: () =>
    client.get("/api/hr/email-logs/sent/count"),

  // Get failed email count
  getFailedEmailCount: () =>
    client.get("/api/hr/email-logs/failed/count"),

  // Get all email logs
  getEmailLogs: () =>
    client.get("/api/hr/email-logs"),

  // Get all leaves
  getLeaves: () =>
    client.get("/api/hr/leave"),

  // Get all salary structures
  getSalaryStructures: () =>
    client.get("/api/hr/salary-structures"),

  // Employee dashboard
  employeeDashboard: () =>
    client.get("/api/employee/dashboard"),

  // HR dashboard (alias)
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
// SALARY STRUCTURES API
// ============================================================

export const salaryApi = useMock ? mockEndpoints.salaryApi : {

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
// LEAVE APPROVAL API (HR)
// ============================================================

export const leaveApprovalApi = useMock ? mockEndpoints.leaveApprovalApi : {

  // Get all leave applications
  getAll: () =>
    client.get("/api/hr/leave"),

  // Get single leave application
  getById: (id) =>
    client.get(`/api/hr/leave/${id}`),

  // Approve a leave application
  approve: (id) =>
    client.put(`/api/hr/leave/${id}/approve`),

  // Reject a leave application
  reject: (id) =>
    client.put(`/api/hr/leave/${id}/reject`)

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

  leaveApprovalApi,

  emailLogApi

};
