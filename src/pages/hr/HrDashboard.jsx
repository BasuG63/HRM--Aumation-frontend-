import React, { useEffect, useState } from "react";
import { dashboardApi } from "../../api/endpoints";
import StatCard from "../../components/StatCard";
import { useNavigate } from "react-router-dom";

export default function HrDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState({
    dashboard: null,
    payroll: [],
    emailLogs: [],
    leaves: [],
    salaryStructures: []
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      // Load all data in parallel
      const [
        dashboardResponse,
        payrollResponse,
        emailLogsResponse,
        leavesResponse,
        salaryStructuresResponse
      ] = await Promise.all([
        dashboardApi.getHrDashboard().catch(e => ({ data: {} })),
        dashboardApi.getPayroll().catch(e => ({ data: [] })),
        dashboardApi.getEmailLogs().catch(e => ({ data: [] })),
        dashboardApi.getLeaves().catch(e => ({ data: [] })),
        dashboardApi.getSalaryStructures().catch(e => ({ data: [] }))
      ]);

      setData({
        dashboard: dashboardResponse.data || {},
        payroll: Array.isArray(payrollResponse.data) ? payrollResponse.data : [],
        emailLogs: Array.isArray(emailLogsResponse.data) ? emailLogsResponse.data : [],
        leaves: Array.isArray(leavesResponse.data) ? leavesResponse.data : [],
        salaryStructures: Array.isArray(salaryStructuresResponse.data) ? salaryStructuresResponse.data : []
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  // Calculate leave statistics
  const leaveStats = {
    pending: data.leaves.filter(l => l.status === "PENDING").length,
    approved: data.leaves.filter(l => l.status === "APPROVED").length,
    rejected: data.leaves.filter(l => l.status === "REJECTED").length
  };

  // Calculate payroll statistics
  const payrollStats = {
    total: data.payroll.length,
    processed: data.payroll.filter(p => p.status === "PROCESSED").length,
    pending: data.payroll.filter(p => p.status !== "PROCESSED").length
  };

  const dashboard = data.dashboard || {};

  if (loading) {
    return (
      <section>
        <div className="page-head">
          <div><h1>HR Dashboard</h1><p>Payroll and leave overview.</p></div>
        </div>
        <div className="card" style={{ textAlign: "center", padding: "40px" }}>
          <p>Loading dashboard data...</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="page-head">
        <div><h1>HR Dashboard</h1><p>Payroll and leave overview.</p></div>
        <button className="btn btn-primary" onClick={loadDashboard}>Refresh</button>
      </div>

      {error && <div className="alert error">{error}</div>}

      {/* TOP STATISTICS */}
      <div className="stats-grid">
        <StatCard label="Total Employees" value={dashboard.totalEmployees || 0} />
        <StatCard label="Pending Payroll" value={payrollStats.pending || 0} />
        <StatCard label="Processed Payroll" value={payrollStats.processed || 0} />
        <StatCard label="Payslips Sent" value={dashboard.payslipsSentSuccessfully || 0} />
        <StatCard label="Failed Emails" value={dashboard.failedEmailDeliveries || 0} />
      </div>

      {/* LEAVE SUMMARY */}
      <div className="stats-grid" style={{ marginBottom: "22px" }}>
        <StatCard label="Pending Leaves" value={leaveStats.pending} />
        <StatCard label="Approved Leaves" value={leaveStats.approved} />
        <StatCard label="Rejected Leaves" value={leaveStats.rejected} />
      </div>

      {/* LEAVE BALANCE */}
      <div className="card">
        <h2>Leave Balance Summary</h2>
        <div className="summary-grid" style={{ maxWidth: "100%" }}>
          <span>Total Casual Leave</span><strong>{dashboard.totalCasualLeave || 0}</strong>
          <span>Total Sick Leave</span><strong>{dashboard.totalSickLeave || 0}</strong>
          <span>Total Earned Leave</span><strong>{dashboard.totalEarnedLeave || 0}</strong>
          <span>Casual Leave Used</span><strong>{dashboard.casualLeaveUsed || 0}</strong>
          <span>Sick Leave Used</span><strong>{dashboard.sickLeaveUsed || 0}</strong>
          <span>Earned Leave Used</span><strong>{dashboard.earnedLeaveUsed || 0}</strong>
        </div>
      </div>

      {/* PAYROLL SECTION */}
      <div className="card table-wrap">
        <h2>Payroll Records</h2>
        {data.payroll.length === 0 ? (
          <p className="muted">No payroll records found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Employee Code</th>
                <th>Employee Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Month/Year</th>
                <th>Gross Salary</th>
                <th>Deductions</th>
                <th>Net Salary</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.payroll.map(p => (
                <tr key={p.id}>
                  <td><strong>{p.employeeCode}</strong></td>
                  <td>{p.employeeName}</td>
                  <td>{p.department || "-"}</td>
                  <td>{p.designation || "-"}</td>
                  <td>{p.month}/{p.year}</td>
                  <td>₹{(p.grossSalary || 0).toLocaleString()}</td>
                  <td>₹{(p.totalDeductions || 0).toLocaleString()}</td>
                  <td><strong>₹{(p.netSalary || 0).toLocaleString()}</strong></td>
                  <td>
                    <span className={`status ${p.status === "PROCESSED" ? "sent" : "failed"}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* EMAIL SECTION */}
      <div className="card table-wrap">
        <h2>Email Delivery Status</h2>
        {data.emailLogs.length === 0 ? (
          <p className="muted">No email logs found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Email</th>
                <th>Payroll ID</th>
                <th>Status</th>
                <th>Sent At</th>
              </tr>
            </thead>
            <tbody>
              {data.emailLogs.map(log => (
                <tr key={log.id}>
                  <td><strong>{log.employeeName}</strong></td>
                  <td>{log.employeeEmail}</td>
                  <td>{log.payrollId || "-"}</td>
                  <td>
                    <span className={`status ${log.status === "SENT" ? "sent" : "failed"}`}>
                      {log.status}
                    </span>
                  </td>
                  <td>{log.sentAt ? new Date(log.sentAt).toLocaleDateString() : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* QUICK ACTIONS */}
      <div className="card">
        <h2>Quick Actions</h2>
        <div className="actions" style={{ gap: "10px", flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={() => navigate("/hr/salary-structures")}>
            Salary Structures
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/hr/leave-approvals")}>
            Leave Approvals
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/hr/payroll")}>
            Process Payroll
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/hr/email-logs")}>
            Email Logs
          </button>
          <button className="btn btn-secondary" onClick={loadDashboard}>
            Refresh Data
          </button>
        </div>
      </div>
    </section>
  );
}