import React, { useEffect, useState } from "react";
import { leaveApi, employeeApi, employeeSalaryApi } from "../../api/endpoints";
import StatCard from "../../components/StatCard";
import ApplyLeave from "./ApplyLeave";
import { useAuth } from "../../context/AuthContext";

export default function EmployeeDashboard() {
  const [balance, setBalance] = useState({});
  const [leaves, setLeaves] = useState([]);
  const [profile, setProfile] = useState(null);
  const [currentSalary, setCurrentSalary] = useState(null);
  const [message, setMessage] = useState("");

  const { user } = useAuth();

  const load = () => {
    const id = user?.id;
    Promise.all([leaveApi.balance(), leaveApi.mine()])
      .then(([b, l]) => { setBalance(b.data); setLeaves(l.data); })
      .catch(() => {});

    if (id) {
      employeeApi.get(id).then(r => setProfile(r.data)).catch(() => {});
      employeeSalaryApi.current(id).then(r => setCurrentSalary(r.data)).catch(() => {});
    }
  };

  useEffect(load, []);

  const onApplied = (newItem) => {
    setMessage("Leave application submitted.");
    // refresh list and balance
    load();
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <section>
      <div className="page-head"><div><h1>Employee Dashboard</h1><p>Your leave and payroll workspace.</p></div></div>
      {message && <div className="alert success">{message}</div>}
      <div className="stats-grid">
        {profile && (
          <div style={{ gridColumn: '1 / -1', padding: 10 }} className="card">
            <strong>{profile.name}</strong> — {profile.designation} • {profile.department}
            <div style={{ fontSize: 13, color: '#666' }}>{profile.email} • {profile.phone}</div>
          </div>
        )}
        <StatCard label="Casual Leave" value={balance.casualLeave} />
        <StatCard label="Sick Leave" value={balance.sickLeave} />
        <StatCard label="Earned Leave" value={balance.earnedLeave} />
        <StatCard label="Leave Applications" value={leaves.length} />
        {currentSalary && (
          <div style={{ gridColumn: '1 / -1' }} className="card" >
            <h3>Current Salary: {currentSalary.structureName}</h3>
            <div>Basic: {currentSalary.basicSalary} • HRA: {currentSalary.hra} • Gross: {currentSalary.grossSalary}</div>
          </div>
        )}
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <h2>Apply for Leave</h2>
        <ApplyLeave onApplied={onApplied} />
      </div>

      <div className="card table-wrap" style={{ marginTop: 20 }}>
        <h2>My Leave Applications</h2>
        <table>
          <thead><tr><th>Type</th><th>Dates</th><th>Days</th><th>Reason</th><th>Status</th></tr></thead>
          <tbody>
            {leaves.map(x => (
              <tr key={x.id}>
                <td>{x.leaveType}</td>
                <td>{x.startDate} → {x.endDate}</td>
                <td>{x.numberOfDays ?? '-'}</td>
                <td>{x.reason}</td>
                <td>{x.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}