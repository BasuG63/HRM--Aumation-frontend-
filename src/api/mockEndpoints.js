// Lightweight mock implementations for frontend development.
// Returns Promises shaped like axios responses: { data: ... }

const wait = (val, ms = 300) => new Promise(res => setTimeout(() => res(val), ms))

const sampleUser = { id: 1, name: 'Basavaraj', email: 'hr@hrm.com', role: 'HR' }
const sampleEmployee = { id: 2, name: 'John Doe', email: 'employee@test.com', role: 'EMPLOYEE' }

export const auth = {
  login: (data) => {
    let user = sampleUser
    const email = typeof data === 'string' ? data : (data?.email || '')
    if (email && email.includes('employee')) {
      user = sampleEmployee
    }
    return wait({ data: { token: 'mock-jwt', ...user } })
  }
}

export const leave = {
  apply: (data) => wait({ data: { id: Date.now(), ...data, status: 'PENDING', numberOfDays: 3 } }),
  my: () => wait({ data: [ { id: 1, leaveType: 'CL', startDate: '2026-08-20', endDate: '2026-08-22', numberOfDays: 3, reason: 'Personal work', status: 'PENDING' } ] }),
  balance: () => wait({ data: { casualLeave: 9, sickLeave: 12, earnedLeave: 15 } })
}

export const hr = {
  pendingLeaves: () => wait({ data: [ { id:1, employeeId:1, employeeName: 'Basavaraj', leaveType:'CL', startDate:'2026-08-20', endDate:'2026-08-22', numberOfDays:3, reason:'Personal work', status:'PENDING' } ] }),
  approve: (id) => wait({ data: { id, status: 'APPROVED', reviewedAt: new Date().toISOString() } }),
  reject: (id) => wait({ data: { id, status: 'REJECTED', reviewedAt: new Date().toISOString() } })
}

export const salary = {
  list: () => wait({ data: [ 
    { id:1, structureName: 'Standard Salary', basicSalary:20000, hra:8000, specialAllowance:7000, grossSalary:35000, pfAmount:2400, esiAmount:0, professionalTax:200, effectiveFrom:'2026-08-01', effectiveTo:null, active:true, createdAt:'2026-08-01T00:00:00Z', updatedAt:'2026-08-01T00:00:00Z' },
    { id:2, structureName: 'Senior Role', basicSalary:30000, hra:12000, specialAllowance:10000, grossSalary:52000, pfAmount:3600, esiAmount:0, professionalTax:300, effectiveFrom:'2026-07-01', effectiveTo:null, active:true, createdAt:'2026-07-01T00:00:00Z', updatedAt:'2026-07-01T00:00:00Z' }
  ] }),
  create: (data) => wait({ data: { id: Date.now(), ...data, grossSalary: (data.basicSalary||0)+(data.hra||0)+(data.specialAllowance||0), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } }),
  getById: (id) => wait({ data: { id, structureName: 'Standard Salary', basicSalary:20000, hra:8000, specialAllowance:7000, grossSalary:35000, pfAmount:2400, esiAmount:0, professionalTax:200, effectiveFrom:'2026-08-01', effectiveTo:null, active:true, createdAt:'2026-08-01T00:00:00Z', updatedAt:'2026-08-01T00:00:00Z' } }),
  update: (id, data) => wait({ data: { id, ...data, grossSalary: (data.basicSalary||0)+(data.hra||0)+(data.specialAllowance||0), updatedAt: new Date().toISOString() } }),
  delete: (id) => wait({ data: 'Salary structure deleted successfully' })
}

export const payroll = {
  process: (data) => wait({ data: { id: Date.now(), employeeId: data.employeeId, employeeCode: 'FTC12', employeeName: sampleUser.name, year: data.year, month: data.month, grossSalary:35000, pfAmount:2400, totalDeductions:2600, netSalary:32400, casualLeave:9, sickLeave:12, earnedLeave:15, casualLeaveUsed:3, status:'PROCESSED' } }),
  getById: (id) => wait({ data: { id } }),
  forMonth: (year, month) => wait({ data: [
    { id: 2, employeeId: 1, employeeCode: 'FTC12', employeeName: 'Basavaraj', department: 'IT', designation: 'Java Developer', year: 2026, month: 8, structureName: 'Standard Salary', basicSalary: 20000.00, hra: 8000.00, specialAllowance: 7000.00, grossSalary: 35000.00, pfAmount: 2400.00, esiAmount: 0.00, professionalTax: 200.00, totalDeductions: 2600.00, netSalary: 32400.00, casualLeave: 9, sickLeave: 12, earnedLeave: 15, casualLeaveUsed: 3, sickLeaveUsed: 0, earnedLeaveUsed: 0, status: 'PROCESSED' }
  ] }),
  sendPayslip: (id) => wait({ data: 'Payslip generated and sent successfully to employee email' }),
  pdfForPayroll: (id) => {
    const blob = new Blob([`Payslip mock for ${id}`], { type: 'application/pdf' })
    return wait({ data: blob, headers: { 'content-type': 'application/pdf' } })
  },
  employeeMy: () => wait({ data: [] }),
  myPdf: (year, month) => {
    const blob = new Blob([`Payslip mock for ${year}-${month}`], { type: 'application/pdf' })
    return wait({ data: blob, headers: { 'content-type': 'application/pdf' } })
  }
}

export const emailLogs = {
  all: () => wait({ data: [ 
    { id:1, payrollId:2, employeeId:1, employeeCode: 'FTC12', employeeName: sampleUser.name, employeeEmail: sampleUser.email, status:'SENT', errorMessage:null, sentAt:new Date().toISOString() },
    { id:2, payrollId:2, employeeId:1, employeeCode: 'FTC12', employeeName: sampleUser.name, employeeEmail: sampleUser.email, status:'SENT', errorMessage:null, sentAt:new Date().toISOString() }
  ]}),
  payroll: (id) => wait({ data: [] }),
  sentCount: () => wait({ data: 2 }),
  failedCount: () => wait({ data: 0 })
}

export const employee = {
  get: (id) => wait({ data: { id, employeeCode: 'FTC12', name: 'Basavaraj', email: 'basavarajagurikar2004@gmail.com', phone: '9663513263', department: 'IT', designation: 'Java Developer', joiningDate: '2026-08-13' } })
}

export const employeeSalary = {
  current: (id) => wait({ data: { id: 1, employeeId: id, employeeCode: 'FTC12', employeeName: 'Basavaraj', structureName: 'Standard Salary', basicSalary: 20000.00, hra: 8000.00, specialAllowance: 7000.00, grossSalary: 35000.00, pfAmount: 2400.00, esiAmount: 0.00, professionalTax: 200.00, effectiveFrom: '2026-08-01', effectiveTo: null, active: true } }),
  history: (id) => wait({ data: [ { id: 1, employeeId: id, employeeCode: 'FTC12', employeeName: 'Basavaraj', structureName: 'Standard Salary', basicSalary: 20000.00, hra: 8000.00, specialAllowance: 7000.00, grossSalary: 35000.00, pfAmount: 2400.00, esiAmount: 0.00, professionalTax: 200.00, effectiveFrom: '2026-08-01', effectiveTo: null, active: true } ] })
}

export default {
  auth,
  leave,
  hr,
  salary,
  payroll,
  emailLogs
}

// Backwards-compatible names
export const authApi = auth
export const dashboardApi = { 
  hr: () => wait({ data: { 
    totalEmployees: 1,
    pendingPayroll: 0,
    processedPayroll: 1,
    payslipsSentSuccessfully: 2,
    failedEmailDeliveries: 0,
    pendingLeaves: 0,
    approvedLeaves: 0,
    rejectedLeaves: 0,
    totalCasualLeave: 9,
    totalSickLeave: 12,
    totalEarnedLeave: 15,
    casualLeaveUsed: 3,
    sickLeaveUsed: 0,
    earnedLeaveUsed: 0
  } }) 
}
export const leaveApi = {
  apply: leave.apply,
  mine: leave.my,
  balance: leave.balance,
  pending: hr.pendingLeaves,
  approve: hr.approve,
  reject: hr.reject
}

export const leaveApprovalApi = {
  getAll: () => wait({ data: [ 
    { id:1, employeeId:1, employeeCode:'EMP001', employeeName: 'Basavaraj', leaveType:'CL', startDate:'2026-08-20', endDate:'2026-08-22', numberOfDays:3, reason:'Personal work', status:'PENDING' },
    { id:2, employeeId:2, employeeCode:'EMP002', employeeName: 'John Doe', leaveType:'SL', startDate:'2026-08-25', endDate:'2026-08-25', numberOfDays:1, reason:'Medical', status:'PENDING' }
  ] }),
  getById: (id) => wait({ data: { id, employeeId:1, employeeCode:'EMP001', employeeName: 'Basavaraj', leaveType:'CL', startDate:'2026-08-20', endDate:'2026-08-22', numberOfDays:3, reason:'Personal work', status:'PENDING' } }),
  approve: (id) => wait({ data: { id, status: 'APPROVED', reviewedAt: new Date().toISOString() } }),
  reject: (id) => wait({ data: { id, status: 'REJECTED', reviewedAt: new Date().toISOString() } })
}

export const salaryApi = {
  getAll: salary.list,
  list: salary.list,
  getById: salary.getById,
  get: salary.getById,
  create: salary.create,
  update: salary.update,
  delete: salary.delete
}

export const payrollApi = {
  process: payroll.process,
  get: payroll.getById,
  employeeHistory: () => wait({ data: [] }),
  month: payroll.forMonth,
  mine: payroll.employeeMy,
  myMonth: payroll.myPdf,
  downloadHrPayslip: payroll.pdfForPayroll,
  downloadMyPayslip: payroll.myPdf,
  sendPayslip: payroll.sendPayslip,
  getAll: payroll.forMonth,
  getPayroll: payroll.forMonth
}

export const emailLogApi = {
  all: emailLogs.all,
  getAll: emailLogs.all,
  payroll: emailLogs.payroll,
  getByPayroll: emailLogs.payroll,
  sentCount: emailLogs.sentCount,
  getSentCount: emailLogs.sentCount,
  failedCount: emailLogs.failedCount,
  getFailedCount: emailLogs.failedCount
}
