import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useHr } from '../context/HrContext';
import type { AttendanceStatus } from '../types/hr';
import { downloadCsv } from '../utils/csv';

export function AttendanceDashboardPage() {
  const { attendance, shift, toggleClock, navigate } = useHr();
  const [statusFilter, setStatusFilter] = useState<'All' | AttendanceStatus>('All');
  const [exportNotice, setExportNotice] = useState(false);

  const filteredLog = useMemo(() => {
    if (statusFilter === 'All') return attendance;
    return attendance.filter((r) => r.status === statusFilter);
  }, [attendance, statusFilter]);

  const handleExport = () => {
    downloadCsv(
      'nexushr-attendance-dec-2026.csv',
      ['Employee', 'ID', 'Department', 'Check In', 'Check Out', 'Work Hours', 'Status'],
      attendance.map((a) => [
        a.employeeName,
        a.employeeId,
        a.dept,
        a.checkIn,
        a.checkOut,
        a.workHours,
        a.status,
      ])
    );
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 4000);
  };

  const getBadgeClass = (status: AttendanceStatus) => {
    if (status === 'On Time') return 'bg-success-container text-on-success-container';
    if (status === 'Late') return 'bg-warning-container text-on-warning-container';
    return 'bg-light-error-container text-light-on-error-container';
  };

  return (
    <AppShell breadcrumbLabel="Attendance Dashboard" activeNav="attendance">
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Header & Export */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Attendance Management
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
              Daily check-in tracking, late arrivals, absence monitoring, and monthly attendance
              logs.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low whitespace-nowrap self-start sm:self-auto"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span>Export Monthly Report</span>
          </button>
        </div>

        {exportNotice && (
          <div
            role="status"
            className="rounded-md p-gutter-md border bg-success-container text-on-success-container border-success/30 flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              check_circle
            </span>
            <p className="font-title text-title-sm">
              Monthly Attendance Report (Dec 2026) exported as CSV.
            </p>
          </div>
        )}

        {/* Check-In / Check-Out Banner + KPIs */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
          <article className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-label text-label-sm text-light-on-primary-container">
                  TODAY&apos;S SHIFT · DEC 10, 2026
                </p>
                <p className="font-headline text-headline-md text-light-on-primary mt-1">
                  {shift.checkedIn
                    ? `Checked In at ${shift.clockInTime}`
                    : `Checked Out at ${shift.clockOutTime}`}
                </p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                  shift.checkedIn
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-primary-container text-light-on-primary-container'
                }`}
              >
                {shift.checkedIn ? 'Active' : 'Completed'}
              </span>
            </div>

            <div className="flex items-center justify-between pt-gutter-sm border-t border-light-on-primary/15">
              <div>
                <p className="font-body text-body-sm text-light-on-primary-container">
                  Elapsed Shift Time
                </p>
                <p className="font-mono text-title-lg text-light-on-primary tabular-nums">
                  {shift.elapsed}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleClock}
                className="px-gutter-md py-gutter-sm rounded bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low whitespace-nowrap"
              >
                <span>{shift.checkedIn ? 'Check Out' : 'Check In'}</span>
              </button>
            </div>
          </article>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between">
              <p className="font-title text-title-md text-light-on-surface-variant">Present Today</p>
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-2">
                1,182
              </p>
              <p className="font-body text-body-sm text-success mt-1 tabular-nums">
                94.7% attendance rate
              </p>
            </article>
            <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between">
              <p className="font-title text-title-md text-light-on-surface-variant">Late Arrivals</p>
              <p className="font-headline text-headline-lg text-warning tabular-nums mt-2">58</p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                After 09:15 AM grace
              </p>
            </article>
            <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between">
              <p className="font-title text-title-md text-light-on-surface-variant">
                Absent / Unplanned
              </p>
              <p className="font-headline text-headline-lg text-light-error tabular-nums mt-2">
                24
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Excludes 42 approved
              </p>
            </article>
          </div>
        </section>

        {/* Attendance History Table */}
        <section className="bg-light-surface border border-light-outline-variant/60 rounded-md shadow-sm overflow-hidden">
          <header className="px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Daily Attendance Log — Dec 10, 2026
            </h2>
            <div className="flex gap-2">
              <select
                aria-label="Filter attendance by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | AttendanceStatus)}
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-sm text-light-on-surface"
              >
                <option value="All">All Statuses</option>
                <option value="On Time">On Time</option>
                <option value="Late">Late</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
                <tr>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Employee
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Department
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Check In
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Check Out
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Work Hours
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40">
                {filteredLog.map((record) => (
                  <tr
                    key={record.id}
                    onClick={() => navigate('employee-profile', record.employeeId)}
                    className="cursor-pointer hover:bg-light-surface-container-low/60 transition-colors"
                  >
                    <td className="px-gutter-md py-3 font-title text-title-sm text-light-on-surface">
                      {record.employeeName}
                    </td>
                    <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant">
                      {record.dept}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {record.checkIn}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {record.checkOut}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {record.workHours}
                    </td>
                    <td className="px-gutter-md py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${getBadgeClass(
                          record.status
                        )}`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
