import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AVATARS,
  INITIAL_ATTENDANCE,
  INITIAL_DEPARTMENTS,
  INITIAL_EMPLOYEES,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYROLL,
  INITIAL_SETTINGS,
} from '../data/seedData';
import type {
  AttendanceRecord,
  Department,
  Employee,
  LeaveRequest,
  LeaveStatus,
  NotificationItem,
  PageId,
  PayrollRecord,
  PortalSettings,
  UserRole,
} from '../types/hr';

interface ShiftState {
  checkedIn: boolean;
  clockInTime: string;
  clockOutTime: string;
  elapsed: string;
}

interface HrPersistedState {
  isAuthenticated: boolean;
  role: UserRole;
  employees: Employee[];
  attendance: AttendanceRecord[];
  leaveRequests: LeaveRequest[];
  departments: Department[];
  payroll: PayrollRecord[];
  notifications: NotificationItem[];
  settings: PortalSettings;
  shift: ShiftState;
  payrollDisbursed: boolean;
}

interface HrContextValue extends HrPersistedState {
  activePage: PageId;
  selectedEmployeeId: string;
  navigate: (page: PageId, employeeId?: string) => void;
  login: (role: UserRole) => void;
  logout: () => void;
  setRole: (role: UserRole) => void;
  addEmployee: (emp: Omit<Employee, 'location' | 'tenure' | 'attendanceRate' | 'leaveBalances' | 'recentCheckIns'> & Partial<Employee>) => void;
  updateEmployee: (id: string, updates: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  toggleClock: () => void;
  submitLeaveRequest: (payload: { type: string; startDate: string; endDate: string; reason: string }) => void;
  decideLeaveRequest: (id: string, decision: Exclude<LeaveStatus, 'Pending'>) => void;
  upsertDepartment: (dept: { id?: string; name: string; headName: string; description?: string }) => void;
  runMonthlyPayroll: () => void;
  markAllNotificationsRead: () => void;
  updateSettings: (next: PortalSettings) => void;
  pendingApprovalCount: number;
  selectedEmployee: Employee;
  activeUser: {
    name: string;
    email: string;
    avatar: string;
    role: UserRole;
  };
}

const STORAGE_KEY = 'nexushr_portal_state_v1';

const DEFAULT_PERSISTED_STATE: HrPersistedState = {
  isAuthenticated: true,
  role: 'Admin',
  employees: INITIAL_EMPLOYEES,
  attendance: INITIAL_ATTENDANCE,
  leaveRequests: INITIAL_LEAVE_REQUESTS,
  departments: INITIAL_DEPARTMENTS,
  payroll: INITIAL_PAYROLL,
  notifications: INITIAL_NOTIFICATIONS,
  settings: INITIAL_SETTINGS,
  shift: {
    checkedIn: true,
    clockInTime: '08:52 AM',
    clockOutTime: '01:04 PM',
    elapsed: '04h 12m',
  },
  payrollDisbursed: false,
};

function loadState(): HrPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<HrPersistedState>;
    return {
      ...DEFAULT_PERSISTED_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

const HrContext = createContext<HrContextValue | null>(null);

const RESTRICTED_PAGES: PageId[] = ['leave-approval', 'departments', 'payroll', 'reports'];

export function HrProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<HrPersistedState>(loadState);
  const [activePage, setActivePage] = useState<PageId>(() =>
    loadState().isAuthenticated ? 'dashboard' : 'login'
  );
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('EMP-1041');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate = (page: PageId, employeeId?: string) => {
    if (employeeId) {
      setSelectedEmployeeId(employeeId);
    }
    if (page === 'login') {
      setActivePage('login');
      return;
    }
    if (state.role === 'Employee' && RESTRICTED_PAGES.includes(page)) {
      setActivePage('dashboard');
      return;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const login = (role: UserRole) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      role,
    }));
    setActivePage('dashboard');
  };

  const logout = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    setActivePage('login');
  };

  const setRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, role }));
    if (role === 'Employee' && RESTRICTED_PAGES.includes(activePage)) {
      setActivePage('dashboard');
    }
  };

  const addEmployee: HrContextValue['addEmployee'] = (emp) => {
    const formattedDate = emp.joinedIso
      ? new Date(emp.joinedIso + 'T00:00:00').toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        })
      : 'Dec 15, 2026';

    const newEmployee: Employee = {
      id: emp.id,
      name: emp.name,
      email: emp.email,
      phone: emp.phone || '+1 (415) 555-0199',
      dept: emp.dept,
      role: emp.role,
      joined: emp.joined || formattedDate,
      joinedIso: emp.joinedIso || '2026-12-15',
      status: emp.status,
      location: emp.location || 'San Francisco HQ (Hybrid)',
      tenure: emp.tenure || '0.1 Yrs',
      attendanceRate: emp.attendanceRate || '100%',
      manager: emp.manager || 'Nasreen Anjum',
      leaveBalances: emp.leaveBalances || { annual: 20, sick: 10, personal: 5 },
      recentCheckIns: emp.recentCheckIns || [
        { date: 'Dec 10, 2026', summary: 'Onboarding Scheduled' },
      ],
      avatar: emp.avatar || AVATARS.elena,
    };

    setState((prev) => ({
      ...prev,
      employees: [newEmployee, ...prev.employees],
      notifications: [
        {
          id: `n-${Date.now()}`,
          text: `${newEmployee.name} (${newEmployee.id}) joined ${newEmployee.dept}`,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  };

  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    setState((prev) => ({
      ...prev,
      employees: prev.employees.map((e) => {
        if (e.id !== id) return e;
        const joined = updates.joinedIso
          ? new Date(updates.joinedIso + 'T00:00:00').toLocaleDateString('en-US', {
              month: 'short',
              day: '2-digit',
              year: 'numeric',
            })
          : e.joined;
        return { ...e, ...updates, joined };
      }),
    }));
  };

  const deleteEmployee = (id: string) => {
    setState((prev) => ({
      ...prev,
      employees: prev.employees.filter((e) => e.id !== id),
    }));
    if (selectedEmployeeId === id) {
      setSelectedEmployeeId('EMP-1041');
    }
  };

  const toggleClock = () => {
    setState((prev) => {
      const nextCheckedIn = !prev.shift.checkedIn;
      const nowTime = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
      return {
        ...prev,
        shift: {
          checkedIn: nextCheckedIn,
          clockInTime: nextCheckedIn ? nowTime : prev.shift.clockInTime,
          clockOutTime: !nextCheckedIn ? nowTime : prev.shift.clockOutTime,
          elapsed: nextCheckedIn ? '04h 12m' : '04h 12m',
        },
      };
    });
  };

  const submitLeaveRequest: HrContextValue['submitLeaveRequest'] = ({
    type,
    startDate,
    endDate,
    reason,
  }) => {
    const start = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');
    const diffDays = Math.max(
      1,
      Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
    );
    const fmt = (d: Date) =>
      d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const dateLabel =
      startDate === endDate
        ? fmt(start)
        : `${start.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })} – ${fmt(end)}`;

    const user =
      state.role === 'Employee'
        ? {
            id: 'EMP-1041',
            name: 'Elena Rostova',
            deptRole: 'Engineering · Senior Cloud Architect',
            avatar: AVATARS.elena,
          }
        : {
            id: 'EMP-1001',
            name: 'Nasreen Anjum',
            deptRole: 'Human Resources · VP Ops',
            avatar: AVATARS.priya,
          };

    const newReq: LeaveRequest = {
      id: `req-${Date.now()}`,
      employeeId: user.id,
      employeeName: user.name,
      employeeDeptRole: user.deptRole,
      avatar: user.avatar,
      type,
      startDate,
      endDate,
      dateLabel,
      days: diffDays,
      reason: reason.trim(),
      status: 'Pending',
      isSelfHistory: true,
    };

    setState((prev) => ({
      ...prev,
      leaveRequests: [newReq, ...prev.leaveRequests],
      notifications: [
        {
          id: `n-${Date.now()}`,
          text: `${user.name} requested ${diffDays} day${diffDays > 1 ? 's' : ''} ${type}`,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  };

  const decideLeaveRequest = (id: string, decision: Exclude<LeaveStatus, 'Pending'>) => {
    setState((prev) => ({
      ...prev,
      leaveRequests: prev.leaveRequests.map((r) => (r.id === id ? { ...r, status: decision } : r)),
    }));
  };

  const upsertDepartment: HrContextValue['upsertDepartment'] = ({
    id,
    name,
    headName,
    description,
  }) => {
    const headEmployee = state.employees.find((e) => e.name === headName);
    const headAvatar = headEmployee?.avatar || AVATARS.priya;

    setState((prev) => {
      if (id) {
        return {
          ...prev,
          departments: prev.departments.map((d) =>
            d.id === id
              ? {
                  ...d,
                  name,
                  headName,
                  headAvatar,
                  description: description ?? d.description,
                }
              : d
          ),
        };
      }
      const newDept: Department = {
        id: `dept-${Date.now()}`,
        name,
        shortName: name.split('&')[0].trim(),
        staffCount: 18,
        percentage: 5,
        description:
          description ||
          'Cross-functional enterprise unit supporting product delivery and operations.',
        headName,
        headAvatar,
        attendanceRate: '96.0%',
        retentionRate: '95.5%',
        colorClass: 'bg-light-secondary',
        badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
      };
      return {
        ...prev,
        departments: [...prev.departments, newDept],
      };
    });
  };

  const runMonthlyPayroll = () => {
    setState((prev) => ({
      ...prev,
      payrollDisbursed: true,
      payroll: prev.payroll.map((p) => ({ ...p, status: 'Processed' })),
      notifications: [
        {
          id: `n-${Date.now()}`,
          text: 'December 2026 payroll batch run completed',
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const updateSettings = (next: PortalSettings) => {
    setState((prev) => ({
      ...prev,
      settings: next,
    }));
  };

  const pendingApprovalCount = useMemo(
    () => state.leaveRequests.filter((r) => r.status === 'Pending').length,
    [state.leaveRequests]
  );

  const selectedEmployee = useMemo(
    () =>
      state.employees.find((e) => e.id === selectedEmployeeId) ||
      state.employees[0] ||
      INITIAL_EMPLOYEES[0],
    [state.employees, selectedEmployeeId]
  );

  const activeUser = useMemo(() => {
    if (state.role === 'Employee') {
      return {
        name: 'Elena Rostova',
        email: 'elena.rostova@nexushr.io',
        avatar: AVATARS.elena,
        role: state.role,
      };
    }
    if (state.role === 'HR Manager') {
      return {
        name: 'Nasreen Anjum',
        email: 'hr.ops@nexushr.io',
        avatar: AVATARS.priya,
        role: state.role,
      };
    }
    return {
      name: 'Nasreen Anjum',
      email: 'nasreen.anjum@nexushr.io',
      avatar: AVATARS.priya,
      role: state.role,
    };
  }, [state.role]);

  const value: HrContextValue = {
    ...state,
    activePage,
    selectedEmployeeId,
    navigate,
    login,
    logout,
    setRole,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    toggleClock,
    submitLeaveRequest,
    decideLeaveRequest,
    upsertDepartment,
    runMonthlyPayroll,
    markAllNotificationsRead,
    updateSettings,
    pendingApprovalCount,
    selectedEmployee,
    activeUser,
  };

  return <HrContext.Provider value={value}>{children}</HrContext.Provider>;
}

export function useHr(): HrContextValue {
  const ctx = useContext(HrContext);
  if (!ctx) throw new Error('useHr must be used within HrProvider');
  return ctx;
}
