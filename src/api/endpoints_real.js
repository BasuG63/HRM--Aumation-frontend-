import api from './client'

export const auth = {
  login: (email, password) => api.post('/api/auth/login', { email, password })
}

export const leave = {
  apply: async (data) => {
    const paths = ['/api/employee/leaves', '/api/employee/leave', '/api/leaves', '/api/leave'];
    for (const p of paths) {
      try { return await api.post(p, data); } catch (e) {
        if (e.response && e.response.status === 404) {
          console.warn('[leave.apply] 404 for', p);
          continue;
        }
        throw e;
      }
    }
    return Promise.reject(new Error('No leave apply endpoint available'));
  },
  my: async () => {
    const paths = ['/api/employee/leaves', '/api/employee/leave', '/api/leaves', '/api/leave'];
    for (const p of paths) {
      try { return await api.get(p); } catch (e) {
        if (e.response && e.response.status === 404) {
          console.warn('[leave.my] 404 for', p);
          continue;
        }
        throw e;
      }
    }
    return Promise.reject(new Error('No leave list endpoint available'));
  },
  balance: async () => {
    const paths = ['/api/employee/leave-balance', '/api/employee/leaveBalance', '/api/leave-balance', '/api/leaveBalance'];
    for (const p of paths) {
      try { return await api.get(p); } catch (e) {
        if (e.response && e.response.status === 404) {
          console.warn('[leave.balance] 404 for', p);
          continue;
        }
        throw e;
      }
    }
    return Promise.reject(new Error('No leave balance endpoint available'));
  }
}

export const hr = {
  pendingLeaves: () => api.get('/api/hr/leaves'),
  approve: (id) => api.put(`/api/hr/leaves/${id}/approve`),
  reject: (id, body) => api.put(`/api/hr/leaves/${id}/reject`, body)
}

export const employee = {
  get: (id) => api.get(`/api/hr/employees/${id}`)
}

export const employeeSalary = {
  current: (id) => api.get(`/api/hr/employee-salary/${id}/current`),
  history: (id) => api.get(`/api/hr/employee-salary/${id}/history`)
}

export const salary = {
  list: () => api.get('/api/hr/salary-structures'),
  create: (data) => api.post('/api/hr/salary-structures', data),
  get: (id) => api.get(`/api/hr/salary-structures/${id}`),
  update: (id, data) => api.put(`/api/hr/salary-structures/${id}`, data),
  remove: (id) => api.delete(`/api/hr/salary-structures/${id}`)
}

export const payroll = {
  process: async (data) => {
    const paths = ['/api/hr/payroll/process', '/api/hr/payroll', '/api/payroll/process', '/api/payroll'];
    for (const p of paths) {
      try { return await api.post(p, data); } catch (e) {
        if (e.response && e.response.status === 404) {
          console.warn('[payroll.process] 404 for', p);
          continue;
        }
        throw e;
      }
    }
    return Promise.reject(new Error('No payroll process endpoint available'));
  },
  getById: (id) => api.get(`/api/hr/payroll/${id}`),
  forMonth: (year, month) => api.get(`/api/hr/payroll/${year}/${month}`),
  sendPayslip: (id) => api.post(`/api/hr/payroll/${id}/payslip/email`),
  pdfForPayroll: (id) => api.get(`/api/hr/payroll/${id}/payslip/pdf`, { responseType: 'blob' }),
  employeeMy: () => api.get('/api/employee/payroll/my'), // may be unimplemented on backend
  myPdf: (year, month) => api.get(`/api/employee/payroll/my/${year}/${month}/pdf`, { responseType: 'blob' })
}

export const emailLogs = {
  all: () => api.get('/api/hr/email-logs'),
  payroll: (id) => api.get(`/api/hr/email-logs/payroll/${id}`),
  sentCount: () => api.get('/api/hr/email-logs/sent/count'),
  failedCount: () => api.get('/api/hr/email-logs/failed/count')
}

export default {
  auth,
  leave,
  hr,
  salary,
  payroll,
  emailLogs
}

// Backwards-compatible API names used across the app
export const authApi = {
  login: (data) => api.post('/api/auth/login', data),
}

export const dashboardApi = {
  hr: () => api.get('/api/hr/payroll/dashboard'),
}

export const leaveApi = {
  apply: async (data) => {
    const paths = ['/api/employee/leaves', '/api/employee/leave', '/api/leaves', '/api/leave'];
    for (const p of paths) {
      try { return await api.post(p, data); } catch (e) {
        if (e.response && e.response.status === 404) continue;
        throw e;
      }
    }
    return Promise.reject(new Error('No leave apply endpoint available'));
  },
  mine: async () => {
    const paths = ['/api/employee/leaves', '/api/employee/leave', '/api/leaves', '/api/leave'];
    for (const p of paths) {
      try { return await api.get(p); } catch (e) {
        if (e.response && e.response.status === 404) continue;
        throw e;
      }
    }
    return Promise.reject(new Error('No leave list endpoint available'));
  },
  balance: async () => {
    const paths = ['/api/employee/leave-balance', '/api/employee/leaveBalance', '/api/leave-balance', '/api/leaveBalance'];
    for (const p of paths) {
      try { return await api.get(p); } catch (e) {
        if (e.response && e.response.status === 404) continue;
        throw e;
      }
    }
    return Promise.reject(new Error('No leave balance endpoint available'));
  },
  pending: () => api.get('/api/hr/leaves'),
  approve: (id) => api.put(`/api/hr/leaves/${id}/approve`),
  reject: (id, body) => api.put(`/api/hr/leaves/${id}/reject`, body),
}

export const salaryApi = {
  list: () => api.get('/api/hr/salary-structures'),
  get: (id) => api.get(`/api/hr/salary-structures/${id}`),
  create: (data) => api.post('/api/hr/salary-structures', data),
  update: (id, data) => api.put(`/api/hr/salary-structures/${id}`, data),
  remove: (id) => api.delete(`/api/hr/salary-structures/${id}`),
}

export const payrollApi = {
  process: (data) => api.post('/api/hr/payroll/process', data),
  get: (id) => api.get(`/api/hr/payroll/${id}`),
  employeeHistory: (employeeId) => api.get(`/api/hr/payroll/employee/${employeeId}`),
  month: (year, month) => api.get(`/api/hr/payroll/${year}/${month}`),
  mine: () => api.get('/api/employee/payroll/my'),
  myMonth: (year, month) => api.get(`/api/employee/payroll/my/${year}/${month}`),
  downloadHrPayslip: (payrollId) => api.get(`/api/hr/payroll/${payrollId}/payslip/pdf`, { responseType: 'blob' }),
  downloadMyPayslip: (year, month) => api.get(`/api/employee/payroll/my/${year}/${month}/pdf`, { responseType: 'blob' }),
  sendPayslip: (payrollId) => api.post(`/api/hr/payroll/${payrollId}/payslip/email`),
}

export const emailLogApi = {
  all: () => api.get('/api/hr/email-logs'),
  payroll: (payrollId) => api.get(`/api/hr/email-logs/payroll/${payrollId}`),
  sentCount: () => api.get('/api/hr/email-logs/sent/count'),
  failedCount: () => api.get('/api/hr/email-logs/failed/count'),
}
