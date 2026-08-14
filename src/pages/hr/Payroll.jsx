import React, { useState } from "react";
import { payrollApi } from "../../api/endpoints";
import FormField from "../../components/FormField";
import { required } from "../../utils/validation";
import { downloadBlob } from "../../utils/download";

export default function Payroll() {
  const [form, setForm] = useState({ employeeId: "", year: new Date().getFullYear(), month: new Date().getMonth()+1 });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const process = async e => {
    e.preventDefault();
    if (!required(form.employeeId, "Employee ID")) return;
    try {
      setError("");
      const r = await payrollApi.process({
        employeeId: Number(form.employeeId),
        year: Number(form.year),
        month: Number(form.month)
      });
      setResult(r.data);
    } catch (e) {
      setError(e.response?.data?.message || e.response?.data || "Payroll processing failed");
    }
  };

  const download = async () => {
    if (!result?.id) return;
    const r = await payrollApi.downloadHrPayslip(result.id);
    downloadBlob(r, `payslip-${result.employeeCode || result.id}.pdf`);
  };

  const send = async () => {
    if (!result?.id) return;
    try {
      await payrollApi.sendPayslip(result.id);
      alert("Payslip email request completed.");
    } catch (e) {
      setError(e.response?.data?.message || "Email failed");
    }
  };

  return (
    <section>
      <div className="page-head"><div><h1>Monthly Payroll</h1><p>Process one employee for a selected month.</p></div></div>
      {error && <div className="alert error">{error}</div>}
      <form className="card form-grid" onSubmit={process}>
        <FormField label="Employee ID" name="employeeId" type="number" value={form.employeeId} onChange={change} required/>
        <FormField label="Year" name="year" type="number" value={form.year} onChange={change} required/>
        <FormField label="Month (1-12)" name="month" type="number" min="1" max="12" value={form.month} onChange={change} required/>
        <div><button className="btn btn-primary" type="submit">Process Payroll</button></div>
      </form>

      {result && (
        <div className="card">
          <h2>Payslip Summary</h2>
          <div className="summary-grid">
            <span>Employee</span><strong>{result.employeeName}</strong>
            <span>Period</span><strong>{result.month}/{result.year}</strong>
            <span>Gross</span><strong>₹{result.grossSalary}</strong>
            <span>Deductions</span><strong>₹{result.totalDeductions}</strong>
            <span>Net Salary</span><strong>₹{result.netSalary}</strong>
          </div>
          <div className="actions">
            <button className="btn btn-secondary" onClick={download}>Download PDF</button>
            <button className="btn btn-primary" onClick={send}>Send Payslip Email</button>
          </div>
        </div>
      )}
    </section>
  );
}