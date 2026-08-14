import React, { useState } from "react";
import { leaveApi } from "../../api/endpoints";
import FormField from "../../components/FormField";
import { dateRange, required } from "../../utils/validation";

export default function ApplyLeave({ onApplied }) {
  const [form, setForm] = useState({ leaveType: "CL", startDate: "", endDate: "", reason: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setError(""); setSuccess("");
    const errors = [
      required(form.leaveType, "Leave type"),
      dateRange(form.startDate, form.endDate),
      required(form.reason, "Reason")
    ].filter(Boolean);
    if (errors.length) return setError(errors[0]);

    try {
      const res = await leaveApi.apply(form);
      setSuccess("Leave application submitted successfully.");
      setForm({ leaveType: "CL", startDate: "", endDate: "", reason: "" });
      if (typeof onApplied === 'function') onApplied(res.data);
    } catch (e) {
      setError(e.response?.data?.message || e.response?.data || "Unable to apply leave");
    }
  };

  return (
    <div>
      {!onApplied && (
        <div className="page-head"><div><h1>Apply Leave</h1><p>Submit a new leave application.</p></div></div>
      )}
      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}
      <form className="card form-grid" onSubmit={submit}>
        <div className="field">
          <label>Leave type *</label>
          <select name="leaveType" value={form.leaveType} onChange={change}>
            <option value="CL">Casual Leave (CL)</option>
            <option value="SL">Sick Leave (SL)</option>
            <option value="EL">Earned Leave (EL)</option>
          </select>
        </div>
        <FormField label="Start date" name="startDate" type="date" value={form.startDate} onChange={change} required/>
        <FormField label="End date" name="endDate" type="date" value={form.endDate} onChange={change} required/>
        <div className="field full-span">
          <label>Reason *</label>
          <textarea name="reason" value={form.reason} onChange={change} rows="4" placeholder="Reason for leave"/>
        </div>
        <div><button className="btn btn-primary" type="submit">Apply Leave</button></div>
      </form>
    </div>
  );
}