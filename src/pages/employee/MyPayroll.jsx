import React, { useEffect, useState } from "react";
import { payrollApi } from "../../api/endpoints";
import { downloadBlob } from "../../utils/download";

export default function MyPayroll() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    payrollApi.mine().then(r => setItems(r.data)).catch(e =>
      setError(e.response?.data?.message || "Unable to load payroll")
    );
  }, []);

  const download = async (x) => {
    try {
      const r = await payrollApi.downloadMyPayslip(x.year, x.month);
      downloadBlob(r, `payslip-${x.year}-${x.month}.pdf`);
    } catch (e) {
      setError(e.response?.data?.message || "Unable to download payslip");
    }
  };

  return (
    <section>
      <div className="page-head"><div><h1>My Payroll</h1><p>View salary history and download payslips.</p></div></div>
      {error && <div className="alert error">{error}</div>}
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Period</th><th>Gross</th><th>Deductions</th><th>Net</th><th>Status</th><th></th></tr></thead>
          <tbody>{items.map(x => (
            <tr key={x.id}>
              <td>{x.month}/{x.year}</td>
              <td>₹{x.grossSalary}</td>
              <td>₹{x.totalDeductions}</td>
              <td><strong>₹{x.netSalary}</strong></td>
              <td>{x.status}</td>
              <td><button className="btn btn-secondary" onClick={() => download(x)}>PDF</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}