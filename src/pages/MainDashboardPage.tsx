import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { AVATARS } from '../data/seedData';
import { useHr } from '../context/HrContext';

const GROWTH_BARS = [
  { month: 'Jul', heightClass: 'h-[55%]', bgClass: 'bg-light-primary/25', labelClass: 'text-light-on-surface-variant' },
  { month: 'Aug', heightClass: 'h-[62%]', bgClass: 'bg-light-primary/35', labelClass: 'text-light-on-surface-variant' },
  { month: 'Sep', heightClass: 'h-[70%]', bgClass: 'bg-light-primary/50', labelClass: 'text-light-on-surface-variant' },
  { month: 'Oct', heightClass: 'h-[78%]', bgClass: 'bg-light-primary/65', labelClass: 'text-light-on-surface-variant' },
  { month: 'Nov', heightClass: 'h-[88%]', bgClass: 'bg-light-primary/80', labelClass: 'text-light-on-surface-variant' },
  { month: 'Dec', heightClass: 'h-[96%]', bgClass: 'bg-light-secondary', labelClass: 'text-light-on-surface font-semibold' },
];

export function MainDashboardPage() {
  const { navigate, role, employees, departments, pendingApprovalCount, leaveRequests } = useHr();

  const baseHeadcountOffset = employees.length - 6;
  const totalEmployeesDisplay = (1248 + baseHeadcountOffset).toLocaleString();
  const approvedLeavesDelta = leaveRequests.filter((r) => !r.isSelfHistory && r.status === 'Approved').length;
  const onLeaveDisplay = 42 + approvedLeavesDelta;

  const recentActivities = [
    {
      employeeId: 'EMP-1041',
      name: 'Elena Rostova',
      avatar: AVATARS.elena,
      activity: 'Checked in (Remote)',
      time: '08:54 AM',
      status: 'On Time',
      badgeClass: 'bg-success-container text-on-success-container',
    },
    {
      employeeId: 'EMP-1042',
      name: 'Marcus Vance',
      avatar: AVATARS.marcus,
      activity: 'Checked in (HQ Office)',
      time: '09:18 AM',
      status: 'Late',
      badgeClass: 'bg-warning-container text-on-warning-container',
    },
    {
      employeeId: 'EMP-1044',
      name: 'Sofia Alvarez',
      avatar: AVATARS.sofia,
      activity: 'Submitted Annual Leave',
      time: 'Yesterday',
      status: 'Pending',
      badgeClass: 'bg-info-container text-on-info-container',
    },
    {
      employeeId: 'EMP-1043',
      name: 'David Chen',
      avatar: AVATARS.david,
      activity: 'Completed Q4 Review',
      time: 'Dec 08',
      status: 'Verified',
      badgeClass: 'bg-success-container text-on-success-container',
    },
  ];

  return (
    <AppShell breadcrumbLabel="Main Dashboard" activeNav="dashboard">
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Page Header & Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Executive Overview
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
              Workforce metrics, attendance pulse, and pending HR actions for Dec 10, 2026.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {role !== 'Employee' ? (
              <button
                type="button"
                onClick={() => navigate('leave-approval')}
                className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  fact_check
                </span>
                <span>Review Leaves ({pendingApprovalCount})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('leave-management')}
                className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  event_available
                </span>
                <span>Request Leave</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('add-employee')}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person_add
              </span>
              <span>Add Employee</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
          <article className="h-full bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-title text-title-md text-light-on-surface-variant">
                  Total Employees
                </h2>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
                  {totalEmployeesDisplay}
                </p>
              </div>
              <span className="w-10 h-10 rounded bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  groups
                </span>
              </span>
            </header>
            <p className="font-body text-body-sm text-success flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                trending_up
              </span>
              +4.2% vs last quarter
            </p>
          </article>

          <article className="h-full bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-title text-title-md text-light-on-surface-variant">
                  Active Today
                </h2>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
                  1,182
                </p>
              </div>
              <span className="w-10 h-10 rounded bg-success-container text-on-success-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  verified
                </span>
              </span>
            </header>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              94.7% of total workforce
            </p>
          </article>

          <article className="h-full bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-title text-title-md text-light-on-surface-variant">On Leave</h2>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
                  {onLeaveDisplay}
                </p>
              </div>
              <span className="w-10 h-10 rounded bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  beach_access
                </span>
              </span>
            </header>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              28 Annual · 14 Medical
            </p>
          </article>

          <article className="h-full bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h2 className="font-title text-title-md text-light-on-surface-variant">
                  New Joiners (Dec)
                </h2>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
                  {24 + Math.max(0, baseHeadcountOffset)}
                </p>
              </div>
              <span className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  person_add
                </span>
              </span>
            </header>
            <p className="font-body text-body-sm text-light-secondary">
              18 Engineering · 6 Product
            </p>
          </article>
        </section>

        {/* Charts Row: Employee Growth & Department Distribution */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
          {/* Employee Growth Chart */}
          <article className="lg:col-span-7 bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Employee Growth Trend
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Net headcount growth across 2026
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">
                +146 YTD
              </span>
            </header>
            <div className="h-52 flex items-end justify-between gap-2 pt-4 border-b border-light-outline-variant/50">
              {GROWTH_BARS.map((bar) => (
                <div
                  key={bar.month}
                  className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                >
                  <div className={`w-full max-w-[32px] rounded-t ${bar.bgClass} ${bar.heightClass}`} />
                  <span className={`font-label text-label-sm ${bar.labelClass}`}>{bar.month}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Department Distribution */}
          <article className="lg:col-span-5 bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Department Distribution
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Headcount by business unit
                </p>
              </div>
              {role !== 'Employee' && (
                <button
                  type="button"
                  onClick={() => navigate('departments')}
                  className="font-label text-label-md text-light-secondary hover:underline"
                >
                  View all
                </button>
              )}
            </header>
            <div className="flex flex-col gap-gutter-sm">
              {departments.slice(0, 5).map((dept) => (
                <div key={dept.id}>
                  <div className="flex justify-between font-body text-body-sm mb-1">
                    <span className="text-light-on-surface">{dept.name}</span>
                    <span className="text-light-on-surface-variant tabular-nums">
                      {dept.staffCount} ({dept.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-light-surface-container rounded-full overflow-hidden">
                    <div
                      className={`h-full ${dept.colorClass} rounded-full`}
                      style={{ width: `${dept.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* Attendance Overview + Recent Activities + Upcoming Milestones */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
          {/* Recent Employee Activities Table */}
          <article className="lg:col-span-7 bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Recent Employee Activities
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Latest check-ins, onboarding, and leave updates
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('attendance')}
                className="font-label text-label-md text-light-secondary hover:underline"
              >
                Attendance log
              </button>
            </header>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="border-b border-light-outline-variant/60">
                  <tr>
                    <th scope="col" className="py-2 font-label text-label-md text-light-on-surface-variant">
                      Employee
                    </th>
                    <th scope="col" className="py-2 font-label text-label-md text-light-on-surface-variant">
                      Activity
                    </th>
                    <th scope="col" className="py-2 font-label text-label-md text-light-on-surface-variant">
                      Time
                    </th>
                    <th scope="col" className="py-2 font-label text-label-md text-light-on-surface-variant">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/40">
                  {recentActivities.map((item) => (
                    <tr
                      key={item.employeeId}
                      onClick={() => navigate('employee-profile', item.employeeId)}
                      className="cursor-pointer hover:bg-light-surface-container-low/60 transition-colors"
                    >
                      <td className="py-2.5 flex items-center gap-2">
                        <Avatar src={item.avatar} name={item.name} className="w-7 h-7" />
                        <span className="font-body text-body-md text-light-on-surface">
                          {item.name}
                        </span>
                      </td>
                      <td className="py-2.5 font-body text-body-md text-light-on-surface-variant">
                        {item.activity}
                      </td>
                      <td className="py-2.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {item.time}
                      </td>
                      <td className="py-2.5">
                        <span
                          className={`px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${item.badgeClass}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Attendance Overview & Upcoming Milestones */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Attendance Overview
                </h2>
                <span className="font-label text-label-md text-success tabular-nums">
                  94.7% Present
                </span>
              </header>
              <div className="grid grid-cols-3 gap-gutter-sm text-center">
                <div className="p-gutter-sm rounded bg-light-surface-container-low">
                  <p className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                    1,124
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">On Time</p>
                </div>
                <div className="p-gutter-sm rounded bg-light-surface-container-low">
                  <p className="font-headline text-headline-sm text-warning tabular-nums">58</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Late Arrival
                  </p>
                </div>
                <div className="p-gutter-sm rounded bg-light-surface-container-low">
                  <p className="font-headline text-headline-sm text-light-error tabular-nums">24</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Unscheduled
                  </p>
                </div>
              </div>
            </article>

            <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Upcoming Milestones
              </h2>
              <button
                type="button"
                onClick={() => navigate('employee-profile', 'EMP-1045')}
                className="flex items-center justify-between py-2 border-b border-light-outline-variant/40 text-left hover:bg-light-surface-container-low/50 rounded px-1 -mx-1 transition-colors"
              >
                <div className="flex items-center gap-gutter-sm">
                  <Avatar src={AVATARS.liam} name="Liam O'Connor" className="w-9 h-9" />
                  <div>
                    <p className="font-title text-title-sm text-light-on-surface">Liam O'Connor</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      6-Year Work Anniversary
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums whitespace-nowrap">
                  Dec 12
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('employee-profile', 'EMP-1041')}
                className="flex items-center justify-between py-2 text-left hover:bg-light-surface-container-low/50 rounded px-1 -mx-1 transition-colors"
              >
                <div className="flex items-center gap-gutter-sm">
                  <Avatar src={AVATARS.elena} name="Elena Rostova" className="w-9 h-9" />
                  <div>
                    <p className="font-title text-title-sm text-light-on-surface">Elena Rostova</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Birthday Celebration
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm tabular-nums whitespace-nowrap">
                  Dec 15
                </span>
              </button>
            </article>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
