import { HrProvider, useHr } from './context/HrContext';
import { AddEmployeePage } from './pages/AddEmployeePage';
import { AttendanceDashboardPage } from './pages/AttendanceDashboardPage';
import { DepartmentManagementPage } from './pages/DepartmentManagementPage';
import { EditEmployeePage } from './pages/EditEmployeePage';
import { EmployeeDirectoryPage } from './pages/EmployeeDirectoryPage';
import { EmployeeProfilePage } from './pages/EmployeeProfilePage';
import { LeaveApprovalPage } from './pages/LeaveApprovalPage';
import { LeaveManagementPage } from './pages/LeaveManagementPage';
import { LoginPage } from './pages/LoginPage';
import { MainDashboardPage } from './pages/MainDashboardPage';
import { PayrollDashboardPage } from './pages/PayrollDashboardPage';
import { ReportsAnalyticsPage } from './pages/ReportsAnalyticsPage';
import { UserSettingsPage } from './pages/UserSettingsPage';

function PageRouter() {
  const { activePage, isAuthenticated } = useHr();

  if (!isAuthenticated || activePage === 'login') {
    return <LoginPage />;
  }

  switch (activePage) {
    case 'dashboard':
      return <MainDashboardPage />;
    case 'employees':
      return <EmployeeDirectoryPage />;
    case 'employee-profile':
      return <EmployeeProfilePage />;
    case 'add-employee':
      return <AddEmployeePage />;
    case 'edit-employee':
      return <EditEmployeePage />;
    case 'attendance':
      return <AttendanceDashboardPage />;
    case 'leave-management':
      return <LeaveManagementPage />;
    case 'leave-approval':
      return <LeaveApprovalPage />;
    case 'departments':
      return <DepartmentManagementPage />;
    case 'payroll':
      return <PayrollDashboardPage />;
    case 'reports':
      return <ReportsAnalyticsPage />;
    case 'settings':
      return <UserSettingsPage />;
    default:
      return <MainDashboardPage />;
  }
}

export default function App() {
  return (
    <HrProvider>
      <PageRouter />
    </HrProvider>
  );
}
