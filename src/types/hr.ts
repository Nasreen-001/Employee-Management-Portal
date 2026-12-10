export type UserRole = 'Admin' | 'HR Manager' | 'Employee';

export type PageId =
  | 'login'
  | 'dashboard'
  | 'employees'
  | 'employee-profile'
  | 'add-employee'
  | 'edit-employee'
  | 'attendance'
  | 'leave-management'
  | 'leave-approval'
  | 'departments'
  | 'payroll'
  | 'reports'
  | 'settings';

export type EmployeeStatus = 'Active' | 'On Leave' | 'Probation' | 'Contract' | 'Terminated';

export interface CheckInLog {
  date: string;
  summary: string;
  isActive?: boolean;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  dept: string;
  role: string;
  joined: string;
  joinedIso: string;
  status: EmployeeStatus;
  location: string;
  tenure: string;
  attendanceRate: string;
  manager: string;
  leaveBalances: {
    annual: number;
    sick: number;
    personal: number;
  };
  recentCheckIns: CheckInLog[];
  avatar: string;
}

export type AttendanceStatus = 'On Time' | 'Late' | 'Absent';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  dept: string;
  checkIn: string;
  checkOut: string;
  workHours: string;
  status: AttendanceStatus;
}

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeDeptRole: string;
  avatar: string;
  type: string;
  startDate: string;
  endDate: string;
  dateLabel: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  isSelfHistory?: boolean;
}

export interface Department {
  id: string;
  name: string;
  shortName: string;
  staffCount: number;
  percentage: number;
  description: string;
  headName: string;
  headAvatar: string;
  attendanceRate: string;
  retentionRate: string;
  colorClass: string;
  badgeClass: string;
}

export type PayrollStatus = 'Processed' | 'Pending Review';

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: PayrollStatus;
}

export interface NotificationItem {
  id: string;
  text: string;
  time: string;
  read: boolean;
}

export interface PortalSettings {
  companyName: string;
  timezone: string;
  workHours: string;
  currency: string;
  permissions: {
    id: string;
    label: string;
    admin: boolean;
    hrManager: boolean;
    employee: boolean;
  }[];
  notifications: {
    leaveAlerts: boolean;
    payrollReminders: boolean;
  };
}
