import React, { useState, useEffect } from "react";
import { employeeSalaryApi } from "../../api/endpoints";
import FormField from "../../components/FormField";
import { required } from "../../utils/validation";

export default function SalaryAssignment() {
  const [step, setStep] = useState("select-employee"); // select-employee, select-structure, review, confirmation
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Lists
  const [employees, setEmployees] = useState([]);
  const [salaryStructures, setSalaryStructures] = useState([]);

  // Selections
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedStructure, setSelectedStructure] = useState(null);
  const [effectiveFrom, setEffectiveFrom] = useState("");

  // Current salary (if exists)
  const [currentSalary, setCurrentSalary] = useState(null);
  const [showRevisionConfirm, setShowRevisionConfirm] = useState(false);

  // Errors
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    loadEmployees();
    loadSalaryStructures();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await employeeSalaryApi.getEmployees();
      setEmployees(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError("Failed to load employees");
    }
  };

  const loadSalaryStructures = async () => {
    try {
      const response = await employeeSalaryApi.getSalaryStructures();
      setSalaryStructures(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError("Failed to load salary structures");
    }
  };

  const handleSelectEmployee = async (employeeId) => {
    const employee = employees.find(e => e.id === Number(employeeId));
    setSelectedEmployee(employee);
    setError("");
    setSuccess("");

    // Check if employee already has active salary
    try {
      const response = await employeeSalaryApi.getCurrentEmployeeSalary(employeeId);
      setCurrentSalary(response.data);
    } catch (err) {
      setCurrentSalary(null);
    }

    setStep("select-structure");
  };

  const handleSelectStructure = (structureId) => {
    const structure = salaryStructures.find(s => s.id === Number(structureId));
    setSelectedStructure(structure);
    setStep("review");
  };

  const handleChangeStructure = () => {
    setSelectedStructure(null);
    setStep("select-structure");
  };

  const handleChangeEmployee = () => {
    setSelectedEmployee(null);
    setSelectedStructure(null);
    setCurrentSalary(null);
    setEffectiveFrom("");
    setFieldErrors({});
    setStep("select-employee");
  };

  const validateAssignment = () => {
    const errors = {};

    if (!selectedEmployee) errors.employee = "Employee is required";
    if (!selectedStructure) errors.structure = "Salary structure is required";
    if (!effectiveFrom) errors.effectiveFrom = "Effective from date is required";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitAssignment = async () => {
    if (!validateAssignment()) return;

    if (currentSalary && currentSalary.active) {
      // Show confirmation if existing active salary
      setShowRevisionConfirm(true);
      return;
    }

    await submitAssignment();
  };

  const submitAssignment = async () => {
    try {
      setLoading(true);
      setError("");

      await employeeSalaryApi.assignSalary({
        employeeId: selectedEmployee.id,
        salaryStructureId: selectedStructure.id,
        effectiveFrom: effectiveFrom
      });

      setSuccess("Salary assigned successfully!");
      
      // Reset form
      setTimeout(() => {
        setSelectedEmployee(null);
        setSelectedStructure(null);
        setCurrentSalary(null);
        setEffectiveFrom("");
        setFieldErrors({});
        setStep("select-employee");
        setShowRevisionConfirm(false);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign salary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>Assign Salary Structure</h1>
          <p>Select employee and assign a salary structure.</p>
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}
      {success && <div className="alert success">{success}</div>}

      {/* STEP 1: SELECT EMPLOYEE */}
      {step === "select-employee" && (
        <div className="card">
          <h2>Step 1: Select Employee</h2>
          {employees.length === 0 ? (
            <p className="muted">No employees found.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Employee Code</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Email</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map(emp => (
                    <tr key={emp.id}>
                      <td><strong>{emp.employeeCode}</strong></td>
                      <td>{emp.name}</td>
                      <td>{emp.department}</td>
                      <td>{emp.designation}</td>
                      <td>{emp.email}</td>
                      <td>
                        <button
                          className="btn btn-primary"
                          onClick={() => handleSelectEmployee(emp.id)}
                          style={{ fontSize: "12px", padding: "6px 10px" }}
                        >
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* STEP 2: SELECT SALARY STRUCTURE */}
      {step === "select-structure" && selectedEmployee && (
        <div>
          {/* Selected Employee Card */}
          <div className="card">
            <h2>Selected Employee</h2>
            <div className="summary-grid">
              <span>Name</span>
              <strong>{selectedEmployee.name}</strong>
              <span>Employee Code</span>
              <strong>{selectedEmployee.employeeCode}</strong>
              <span>Department</span>
              <strong>{selectedEmployee.department}</strong>
              <span>Designation</span>
              <strong>{selectedEmployee.designation}</strong>
              <span>Email</span>
              <strong>{selectedEmployee.email}</strong>
            </div>
            <div className="actions">
              <button
                className="btn btn-secondary"
                onClick={handleChangeEmployee}
              >
                Change Employee
              </button>
            </div>
          </div>

          {/* Current Salary (if exists) */}
          {currentSalary && currentSalary.active && (
            <div className="card alert" style={{ borderLeft: "4px solid #f59e0b" }}>
              <h3 style={{ marginTop: 0, color: "#92400e" }}>⚠ Current Active Salary</h3>
              <div className="summary-grid">
                <span>Structure Name</span>
                <strong>{currentSalary.structureName}</strong>
                <span>Basic Salary</span>
                <strong>₹{(currentSalary.basicSalary || 0).toLocaleString()}</strong>
                <span>HRA</span>
                <strong>₹{(currentSalary.hra || 0).toLocaleString()}</strong>
                <span>Special Allowance</span>
                <strong>₹{(currentSalary.specialAllowance || 0).toLocaleString()}</strong>
                <span>Gross Salary</span>
                <strong>₹{(currentSalary.grossSalary || 0).toLocaleString()}</strong>
                <span>Effective From</span>
                <strong>{new Date(currentSalary.effectiveFrom).toLocaleDateString()}</strong>
              </div>
              <p style={{ color: "#92400e", marginBottom: 0, fontSize: "13px" }}>
                Note: Assigning a new salary will end this salary structure and create a salary revision.
              </p>
            </div>
          )}

          {/* Select Salary Structure */}
          <div className="card">
            <h2>Step 2: Select Salary Structure</h2>
            {salaryStructures.length === 0 ? (
              <p className="muted">No salary structures found.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Structure Name</th>
                      <th>Basic</th>
                      <th>HRA</th>
                      <th>Allowance</th>
                      <th>Gross</th>
                      <th>PF</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salaryStructures.map(struct => (
                      <tr key={struct.id}>
                        <td><strong>{struct.structureName}</strong></td>
                        <td>₹{(struct.basicSalary || 0).toLocaleString()}</td>
                        <td>₹{(struct.hra || 0).toLocaleString()}</td>
                        <td>₹{(struct.specialAllowance || 0).toLocaleString()}</td>
                        <td>₹{(struct.grossSalary || 0).toLocaleString()}</td>
                        <td>₹{(struct.pfAmount || 0).toLocaleString()}</td>
                        <td>
                          <span className={`status ${struct.active ? "sent" : "failed"}`}>
                            {struct.active ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-primary"
                            onClick={() => handleSelectStructure(struct.id)}
                            style={{ fontSize: "12px", padding: "6px 10px" }}
                          >
                            Select
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 3: REVIEW & SET EFFECTIVE DATE */}
      {step === "review" && selectedEmployee && selectedStructure && (
        <div>
          {/* Selected Employee Card */}
          <div className="card">
            <h2>Selected Employee</h2>
            <div className="summary-grid">
              <span>Name</span>
              <strong>{selectedEmployee.name}</strong>
              <span>Employee Code</span>
              <strong>{selectedEmployee.employeeCode}</strong>
            </div>
          </div>

          {/* Selected Salary Structure */}
          <div className="card">
            <h2>Selected Salary Structure</h2>
            <div className="summary-grid">
              <span>Structure Name</span>
              <strong>{selectedStructure.structureName}</strong>
              <span>Basic Salary</span>
              <strong>₹{(selectedStructure.basicSalary || 0).toLocaleString()}</strong>
              <span>HRA</span>
              <strong>₹{(selectedStructure.hra || 0).toLocaleString()}</strong>
              <span>Special Allowance</span>
              <strong>₹{(selectedStructure.specialAllowance || 0).toLocaleString()}</strong>
              <span>Gross Salary</span>
              <strong>₹{(selectedStructure.grossSalary || 0).toLocaleString()}</strong>
              <span>PF Amount</span>
              <strong>₹{(selectedStructure.pfAmount || 0).toLocaleString()}</strong>
              <span>ESI Amount</span>
              <strong>₹{(selectedStructure.esiAmount || 0).toLocaleString()}</strong>
              <span>Professional Tax</span>
              <strong>₹{(selectedStructure.professionalTax || 0).toLocaleString()}</strong>
            </div>
          </div>

          {/* Effective Date */}
          <div className="card">
            <h2>Step 3: Set Effective From Date</h2>
            <form className="form-grid" onSubmit={e => { e.preventDefault(); handleSubmitAssignment(); }}>
              <FormField
                label="Effective From"
                name="effectiveFrom"
                type="date"
                value={effectiveFrom}
                onChange={e => {
                  setEffectiveFrom(e.target.value);
                  if (fieldErrors.effectiveFrom) setFieldErrors({ ...fieldErrors, effectiveFrom: "" });
                }}
                required
                error={fieldErrors.effectiveFrom}
              />

              <div className="full-span actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Assigning..." : "Assign Salary"}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleChangeStructure}
                  disabled={loading}
                >
                  Change Structure
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleChangeEmployee}
                  disabled={loading}
                >
                  Change Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REVISION CONFIRMATION DIALOG */}
      {showRevisionConfirm && (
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
            maxWidth: "500px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
          }}>
            <h2 style={{ marginTop: 0 }}>Confirm Salary Revision</h2>
            <p>
              This employee already has an active salary structure. Assigning a new salary will:
            </p>
            <ul style={{ color: "#6b7280" }}>
              <li>End the current salary on {effectiveFrom ? new Date(effectiveFrom).toLocaleDateString() : "selected date"}</li>
              <li>Start the new salary on {effectiveFrom ? new Date(effectiveFrom).toLocaleDateString() : "selected date"}</li>
              <li>Keep the complete salary history</li>
            </ul>
            <div className="actions">
              <button
                className="btn btn-primary"
                onClick={submitAssignment}
                disabled={loading}
              >
                {loading ? "Processing..." : "Confirm Revision"}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowRevisionConfirm(false)}
                disabled={loading}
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
