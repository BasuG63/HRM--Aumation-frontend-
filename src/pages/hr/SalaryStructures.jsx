import React, { useEffect, useState } from "react";
import { salaryApi } from "../../api/endpoints";
import FormField from "../../components/FormField";
import { positiveNumber, required } from "../../utils/validation";

const empty = {
  structureName: "", basicSalary: "", hra: "", specialAllowance: "",
  pfAmount: "", esiAmount: "", professionalTax: "", effectiveFrom: "", active: true
};

export default function SalaryStructures() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("alert");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const r = await salaryApi.getAll();
      setItems(r.data);
    } catch (e) {
      setMessage(e.response?.data?.message || "Unable to load salary structures");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const change = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const submit = async e => {
    e.preventDefault();
    const next = {
      structureName: required(form.structureName, "Structure name"),
      basicSalary: positiveNumber(form.basicSalary, "Basic salary"),
      hra: positiveNumber(form.hra, "HRA"),
      specialAllowance: positiveNumber(form.specialAllowance, "Special allowance"),
      pfAmount: positiveNumber(form.pfAmount, "PF"),
      esiAmount: positiveNumber(form.esiAmount, "ESI"),
      professionalTax: positiveNumber(form.professionalTax, "Professional tax"),
      effectiveFrom: required(form.effectiveFrom, "Effective from")
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    try {
      const data = {
        structureName: form.structureName,
        basicSalary: Number(form.basicSalary),
        hra: Number(form.hra),
        specialAllowance: Number(form.specialAllowance),
        pfAmount: Number(form.pfAmount),
        esiAmount: Number(form.esiAmount),
        professionalTax: Number(form.professionalTax),
        effectiveFrom: form.effectiveFrom,
        effectiveTo: form.effectiveTo || null,
        active: form.active
      };

      if (editingId) {
        await salaryApi.update(editingId, data);
        setMessage("Salary structure updated successfully.");
      } else {
        await salaryApi.create(data);
        setMessage("Salary structure created successfully.");
      }
      setMessageType("success");
      setForm(empty);
      setEditingId(null);
      setShowForm(false);
      load();
    } catch (e) {
      setMessage(e.response?.data?.message || (editingId ? "Update failed" : "Create failed"));
      setMessageType("error");
    }
  };

  const handleEdit = (item) => {
    setForm({
      structureName: item.structureName,
      basicSalary: item.basicSalary,
      hra: item.hra,
      specialAllowance: item.specialAllowance,
      pfAmount: item.pfAmount,
      esiAmount: item.esiAmount,
      professionalTax: item.professionalTax,
      effectiveFrom: item.effectiveFrom,
      effectiveTo: item.effectiveTo || "",
      active: item.active
    });
    setEditingId(item.id);
    setShowForm(true);
    setMessage("");
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await salaryApi.delete(deleteConfirm);
      setMessage("Salary structure deleted successfully.");
      setMessageType("success");
      setDeleteConfirm(null);
      load();
    } catch (e) {
      setMessage(e.response?.data?.message || "Delete failed");
      setMessageType("error");
    }
  };

  const resetForm = () => {
    setForm(empty);
    setErrors({});
    setEditingId(null);
    setShowForm(false);
    setMessage("");
  };

  const filteredItems = items.filter(x =>
    x.structureName.toLowerCase().includes(search.toLowerCase())
  );

  const grossSalary = Number(form.basicSalary || 0) + Number(form.hra || 0) + Number(form.specialAllowance || 0);
  const totalDeductions = Number(form.pfAmount || 0) + Number(form.esiAmount || 0) + Number(form.professionalTax || 0);
  const netSalary = grossSalary - totalDeductions;

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>Salary Structures</h1>
          <p>Manage earnings, deductions, and salary components.</p>
        </div>
        {!showForm && <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Add Salary Structure</button>}
      </div>

      {message && <div className={`alert ${messageType}`}>{message}</div>}

      {showForm && (
        <div className="card">
          <h2>{editingId ? "Edit Salary Structure" : "Add New Salary Structure"}</h2>
          <form className="form-grid" onSubmit={submit}>
            <FormField label="Structure name" name="structureName" value={form.structureName} onChange={change} required error={errors.structureName} placeholder="e.g., Standard, Senior, Executive"/>
            <FormField label="Basic salary" name="basicSalary" type="number" value={form.basicSalary} onChange={change} required error={errors.basicSalary}/>
            <FormField label="HRA" name="hra" type="number" value={form.hra} onChange={change} error={errors.hra}/>
            <FormField label="Special allowance" name="specialAllowance" type="number" value={form.specialAllowance} onChange={change} error={errors.specialAllowance}/>
            <FormField label="PF amount" name="pfAmount" type="number" value={form.pfAmount} onChange={change} error={errors.pfAmount}/>
            <FormField label="ESI amount" name="esiAmount" type="number" value={form.esiAmount} onChange={change} error={errors.esiAmount}/>
            <FormField label="Professional tax" name="professionalTax" type="number" value={form.professionalTax} onChange={change} error={errors.professionalTax}/>
            <FormField label="Effective from" name="effectiveFrom" type="date" value={form.effectiveFrom} onChange={change} required error={errors.effectiveFrom}/>
            <FormField label="Effective to" name="effectiveTo" type="date" value={form.effectiveTo} onChange={change}/>
            <div className="field">
              <label>
                <input type="checkbox" name="active" checked={form.active} onChange={change}/>
                {" "}Active
              </label>
            </div>

            <div className="full-span">
              <div className="summary-grid">
                <span>Gross Salary</span><strong>₹{Math.round(grossSalary).toLocaleString()}</strong>
                <span>Total Deductions</span><strong>₹{Math.round(totalDeductions).toLocaleString()}</strong>
                <span>Net Salary</span><strong>₹{Math.round(netSalary).toLocaleString()}</strong>
              </div>
            </div>

            <div className="full-span actions">
              <button type="submit" className="btn btn-primary">{editingId ? "Update" : "Create"} Structure</button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {!showForm && (
        <>
          <div className="card">
            <input
              type="text"
              placeholder="Search salary structures..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="full"
              style={{ padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: "8px" }}
            />
          </div>

          <div className="card table-wrap">
            <h2>Existing Structures</h2>
            {loading ? (
              <p>Loading salary structures...</p>
            ) : filteredItems.length === 0 ? (
              <p className="muted">No salary structures found. {search && "Try adjusting your search."}</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Basic</th>
                    <th>HRA</th>
                    <th>Allowance</th>
                    <th>Gross</th>
                    <th>Deductions</th>
                    <th>Status</th>
                    <th>Effective From</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map(x => {
                    const deductions = (x.pfAmount || 0) + (x.esiAmount || 0) + (x.professionalTax || 0);
                    return (
                      <tr key={x.id}>
                        <td><strong>{x.structureName}</strong></td>
                        <td>₹{(x.basicSalary || 0).toLocaleString()}</td>
                        <td>₹{(x.hra || 0).toLocaleString()}</td>
                        <td>₹{(x.specialAllowance || 0).toLocaleString()}</td>
                        <td>₹{(x.grossSalary || 0).toLocaleString()}</td>
                        <td>₹{Math.round(deductions).toLocaleString()}</td>
                        <td><span className={`status ${x.active ? "sent" : "failed"}`}>{x.active ? "Active" : "Inactive"}</span></td>
                        <td>{new Date(x.effectiveFrom).toLocaleDateString()}</td>
                        <td>
                          <div className="actions">
                            <button className="btn btn-secondary" onClick={() => handleEdit(x)} style={{fontSize:"12px",padding:"6px 10px"}}>Edit</button>
                            <button className="btn btn-danger" onClick={() => setDeleteConfirm(x.id)} style={{fontSize:"12px",padding:"6px 10px"}}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {deleteConfirm && (
        <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}}>
          <div style={{background:"white",padding:"24px",borderRadius:"14px",maxWidth:"400px",boxShadow:"0 20px 50px rgba(0,0,0,0.3)"}}>
            <h2 style={{marginTop:0}}>Confirm Delete</h2>
            <p>Are you sure you want to delete this salary structure? This action cannot be undone.</p>
            <div className="actions">
              <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
              <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}