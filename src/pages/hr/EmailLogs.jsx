import React, { useEffect, useState } from "react";
import { emailLogApi } from "../../api/endpoints";

export default function EmailLogs() {
  const [logs, setLogs] = useState([]);
  const [counts, setCounts] = useState({ sent: 0, failed: 0 });

  useEffect(() => {
    Promise.all([
      emailLogApi.all(),
      emailLogApi.sentCount(),
      emailLogApi.failedCount()
    ]).then(([all, sent, failed]) => {
      setLogs(all.data);
      setCounts({ sent: sent.data, failed: failed.data });
    }).catch(() => {});
  }, []);

  return (
    <section>
      <div className="page-head"><div><h1>Email Delivery Logs</h1><p>Monitor payslip delivery status.</p></div></div>
      <div className="stats-grid">
        <div className="stat-card"><span>Sent</span><strong>{counts.sent}</strong></div>
        <div className="stat-card"><span>Failed</span><strong>{counts.failed}</strong></div>
      </div>
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Employee</th><th>Email</th><th>Status</th><th>Sent At</th><th>Error</th></tr></thead>
          <tbody>{logs.map(x => (
            <tr key={x.id}>
              <td>{x.employeeName || x.employeeId}</td>
              <td>{x.employeeEmail}</td>
              <td><span className={`status ${String(x.status).toLowerCase()}`}>{x.status}</span></td>
              <td>{x.sentAt || "-"}</td>
              <td>{x.errorMessage || "-"}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}