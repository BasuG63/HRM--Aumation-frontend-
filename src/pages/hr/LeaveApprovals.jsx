import React, { useEffect, useState } from "react";
import { leaveApprovalApi } from "../../api/endpoints";

export default function LeaveApprovals() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("PENDING");
  const [typeFilter, setTypeFilter] = useState("");
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [actionConfirm, setActionConfirm] = useState(null);
  const [leaveDetails, setLeaveDetails] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const r = await leaveApprovalApi.getAll();
      setItems(r.data);
    } catch (e) {
      setError(e.response?.data?.message || "Unable to load leaves");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAction = async () => {
    if (!actionConfirm) return;
    const { id, type } = actionConfirm;
    try {
      setError("");
      setSuccess("");
      await (type === "approve" ? leaveApprovalApi.approve(id) : leaveApprovalApi.reject(id));
      setSuccess(`Leave ${type === "approve" ? "approved" : "rejected"} successfully.`);
      setActionConfirm(null);
      setSelectedLeave(null);
      setLeaveDetails(null);
      load();
    } catch (e) {
      setError(e.response?.data?.message || `${type} failed`);
    }
  };

  const viewDetails = async (leave) => {
    try {
      const r = await leaveApprovalApi.getById(leave.id);
      setLeaveDetails(r.data);
      setSelectedLeave(leave.id);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to load leave details");
    }
  };

  const leaveTypes = ["CL", "SL", "EL", "LWP"];
  const statuses = ["PENDING", "APPROVED", "REJECTED"];

  // Filter items
  const filteredItems = items.filter(x => {
    const matchesSearch = 
      (x.employeeName || "").toLowerCase().includes(search.toLowerCase()) ||
      (x.employeeCode || "").toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === "" || x.status === statusFilter;
    const matchesType = typeFilter === "" || x.leaveType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>Leave Approvals</h1>
          <p>Review and approve employee leave applications.</p>
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}

      {/* Search and Filters */}
      <div className="card">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          <input
            type="text"
            placeholder="Search by employee name or code..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: "8px" }}
          />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            style={{ padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: "8px" }}
          >
            <option value="">All Statuses</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            style={{ padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: "8px" }}
          >
            <option value="">All Leave Types</option>
            {leaveTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card table-wrap">
        <h2>Leave Applications</h2>
        {loading ? (
          <p>Loading leave applications...</p>
        ) : filteredItems.length === 0 ? (
          <p className="muted">No leave applications found. {search && "Try adjusting your search."}</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Code</th>
                <th>Leave Type</th>
                <th>Dates</th>
                <th>Days</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(x => {
                const statusClass = x.status === "PENDING" ? "alert" : x.status === "APPROVED" ? "sent" : "failed";
                const isPending = x.status === "PENDING";
                return (
                  <tr key={x.id}>
                    <td><strong>{x.employeeName || x.employeeId}</strong></td>
                    <td>{x.employeeCode || "-"}</td>
                    <td>{x.leaveType}</td>
                    <td>{x.startDate} → {x.endDate}</td>
                    <td>{x.numberOfDays}</td>
                    <td>
                      <span className={`status ${statusClass}`}>
                        {x.status}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button
                          className="btn btn-secondary"
                          onClick={() => viewDetails(x)}
                          style={{ fontSize: "12px", padding: "6px 10px" }}
                        >
                          View
                        </button>
                        <button
                          className="btn btn-primary"
                          onClick={() => setActionConfirm({ id: x.id, type: "approve" })}
                          disabled={!isPending}
                          style={{ fontSize: "12px", padding: "6px 10px", opacity: isPending ? 1 : 0.5, cursor: isPending ? "pointer" : "not-allowed" }}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => setActionConfirm({ id: x.id, type: "reject" })}
                          disabled={!isPending}
                          style={{ fontSize: "12px", padding: "6px 10px", opacity: isPending ? 1 : 0.5, cursor: isPending ? "pointer" : "not-allowed" }}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Leave Details Modal */}
      {selectedLeave && leaveDetails && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "white",
            padding: "24px",
            borderRadius: "14px",
            maxWidth: "600px",
            width: "90%",
            maxHeight: "80vh",
            overflow: "auto",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
          }}>
            <h2 style={{ marginTop: 0 }}>Leave Application Details</h2>
            
            <div className="summary-grid" style={{ marginBottom: "24px" }}>
              <span>Employee</span><strong>{leaveDetails.employeeName || leaveDetails.employeeId}</strong>
              <span>Employee Code</span><strong>{leaveDetails.employeeCode || "-"}</strong>
              <span>Leave Type</span><strong>{leaveDetails.leaveType}</strong>
              <span>Status</span><strong>{leaveDetails.status}</strong>
              <span>Start Date</span><strong>{leaveDetails.startDate}</strong>
              <span>End Date</span><strong>{leaveDetails.endDate}</strong>
              <span>Number of Days</span><strong>{leaveDetails.numberOfDays}</strong>
              <span>Reason</span><strong>{leaveDetails.reason}</strong>
            </div>

            <div className="actions">
              <button
                className="btn btn-primary"
                onClick={() => setActionConfirm({ id: leaveDetails.id, type: "approve" })}
                disabled={leaveDetails.status !== "PENDING"}
                style={{ opacity: leaveDetails.status === "PENDING" ? 1 : 0.5, cursor: leaveDetails.status === "PENDING" ? "pointer" : "not-allowed" }}
              >
                Approve
              </button>
              <button
                className="btn btn-danger"
                onClick={() => setActionConfirm({ id: leaveDetails.id, type: "reject" })}
                disabled={leaveDetails.status !== "PENDING"}
                style={{ opacity: leaveDetails.status === "PENDING" ? 1 : 0.5, cursor: leaveDetails.status === "PENDING" ? "pointer" : "not-allowed" }}
              >
                Reject
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setSelectedLeave(null);
                  setLeaveDetails(null);
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Confirmation Dialog */}
      {actionConfirm && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1001
        }}>
          <div style={{
            background: "white",
            padding: "24px",
            borderRadius: "14px",
            maxWidth: "400px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
          }}>
            <h2 style={{ marginTop: 0 }}>Confirm Action</h2>
            <p>Are you sure you want to <strong>{actionConfirm.type}</strong> this leave application?</p>
            <div className="actions">
              <button
                className={`btn ${actionConfirm.type === "approve" ? "btn-primary" : "btn-danger"}`}
                onClick={handleAction}
              >
                {actionConfirm.type.charAt(0).toUpperCase() + actionConfirm.type.slice(1)}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setActionConfirm(null);
                  setSelectedLeave(null);
                  setLeaveDetails(null);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}