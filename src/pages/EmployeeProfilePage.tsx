import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useHr } from '../context/HrContext';

export function EmployeeProfilePage() {
  const { selectedEmployee, navigate } = useHr();

  const statusBadge =
    selectedEmployee.status === 'Active'
      ? 'bg-success-container text-on-success-container'
      : selectedEmployee.status === 'On Leave'
      ? 'bg-warning-container text-on-warning-container'
      : 'bg-info-container text-on-info-container';

  return (
    <AppShell
      breadcrumbLabel="Employee Profile"
      activeNav="employees"
      backLink={{ label: 'Employee Directory', page: 'employees' }}
      showGlobalSearch={false}
      showNotifications={false}
      showProfileDropdown={false}
      headerRight={
        <button
          type="button"
          onClick={() => navigate('edit-employee', selectedEmployee.id)}
          className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            edit
          </span>
          <span>Edit Profile</span>
        </button>
      }
    >
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Profile Hero Card */}
        <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <Avatar
              src={selectedEmployee.avatar}
              name={selectedEmployee.name}
              className="w-20 h-20 border-2 border-light-secondary"
            />
            <div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h1 className="font-headline text-headline-md text-light-on-surface">
                  {selectedEmployee.name}
                </h1>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${statusBadge}`}
                >
                  {selectedEmployee.status}
                </span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                {selectedEmployee.role} · {selectedEmployee.dept}
              </p>
              <p className="font-mono text-mono-sm text-light-on-surface-variant mt-1 tabular-nums">
                {selectedEmployee.id} · {selectedEmployee.location}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-gutter-md border-t md:border-t-0 md:border-l border-light-outline-variant/40 pt-gutter-md md:pt-0 md:pl-gutter-lg">
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">TENURE</p>
              <p className="font-title text-title-lg text-light-on-surface tabular-nums mt-0.5">
                {selectedEmployee.tenure}
              </p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">ATTENDANCE</p>
              <p className="font-title text-title-lg text-success tabular-nums mt-0.5">
                {selectedEmployee.attendanceRate}
              </p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">LEAVE BAL.</p>
              <p className="font-title text-title-lg text-light-on-surface tabular-nums mt-0.5">
                {selectedEmployee.leaveBalances.annual} Days
              </p>
            </div>
          </div>
        </section>

        {/* Details Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
          <article className="lg:col-span-7 bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface border-b border-light-outline-variant/40 pb-2">
              Employment Information
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  EMPLOYEE ID
                </dt>
                <dd className="font-mono text-mono-sm text-light-on-surface mt-1 tabular-nums">
                  {selectedEmployee.id}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  WORK EMAIL
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-1">
                  {selectedEmployee.email}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  PHONE NUMBER
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-1 tabular-nums">
                  {selectedEmployee.phone}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  JOINING DATE
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-1 tabular-nums">
                  {selectedEmployee.joined}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  DEPARTMENT
                </dt>
                <dd className="font-body text-body-md text-light-on-surface mt-1">
                  {selectedEmployee.dept}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  REPORTING MANAGER
                </dt>
                <dd className="font-body text-body-md text-light-secondary mt-1">
                  {selectedEmployee.manager}
                </dd>
              </div>
            </dl>
          </article>

          <article className="lg:col-span-5 bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface border-b border-light-outline-variant/40 pb-2">
              Leave Balance &amp; Recent Log
            </h2>
            <div className="grid grid-cols-3 gap-gutter-sm text-center">
              <div className="p-gutter-sm rounded bg-light-surface-container-low">
                <p className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                  {selectedEmployee.leaveBalances.annual}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Annual</p>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low">
                <p className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                  {selectedEmployee.leaveBalances.sick}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Sick</p>
              </div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low">
                <p className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                  {selectedEmployee.leaveBalances.personal}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Personal</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                RECENT CHECK-INS
              </p>
              {selectedEmployee.recentCheckIns.map((log, idx) => (
                <div
                  key={`${log.date}-${idx}`}
                  className={`flex justify-between font-body text-body-sm py-1.5 ${
                    idx < selectedEmployee.recentCheckIns.length - 1
                      ? 'border-b border-light-outline-variant/40'
                      : ''
                  }`}
                >
                  <span className="text-light-on-surface">{log.date}</span>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      log.isActive ? 'text-success' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {log.summary}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </AppShell>
  );
}
