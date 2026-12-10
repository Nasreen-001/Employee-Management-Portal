import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useHr } from '../context/HrContext';
import { downloadCsv } from '../utils/csv';

type ReportPeriod = 'Q4 2026' | 'Full Year 2026';

export function ReportsAnalyticsPage() {
  const { departments } = useHr();
  const [period, setPeriod] = useState<ReportPeriod>('Q4 2026');
  const [exported, setExported] = useState(false);

  const leaveStats =
    period === 'Q4 2026'
      ? [
          { label: 'Annual Leave', pct: 68, color: 'bg-light-primary' },
          { label: 'Sick Leave', pct: 24, color: 'bg-light-secondary' },
          { label: 'Parental & Floating', pct: 19, color: 'bg-light-tertiary' },
        ]
      : [
          { label: 'Annual Leave', pct: 82, color: 'bg-light-primary' },
          { label: 'Sick Leave', pct: 34, color: 'bg-light-secondary' },
          { label: 'Parental & Floating', pct: 27, color: 'bg-light-tertiary' },
        ];

  const joiningTrends =
    period === 'Q4 2026'
      ? [
          { label: 'Q1', count: 32, height: 'h-[50%]', active: false, opacity: 'bg-light-primary/50' },
          { label: 'Q2', count: 41, height: 'h-[65%]', active: false, opacity: 'bg-light-primary/70' },
          { label: 'Q3', count: 49, height: 'h-[78%]', active: false, opacity: 'bg-light-primary' },
          { label: 'Q4', count: 58, height: 'h-[92%]', active: true, opacity: 'bg-light-secondary' },
        ]
      : [
          { label: 'Q1', count: 32, height: 'h-[55%]', active: false, opacity: 'bg-light-primary/60' },
          { label: 'Q2', count: 41, height: 'h-[70%]', active: false, opacity: 'bg-light-primary/75' },
          { label: 'Q3', count: 49, height: 'h-[84%]', active: false, opacity: 'bg-light-primary' },
          { label: 'Q4', count: 58, height: 'h-[96%]', active: true, opacity: 'bg-light-secondary' },
        ];

  const handleExport = () => {
    downloadCsv(
      `nexushr-workforce-analytics-${period.toLowerCase().replace(/\s+/g, '-')}.csv`,
      ['Department', 'Headcount', 'Attendance Rate', 'Retention'],
      departments.map((d) => [d.name, d.staffCount, d.attendanceRate, d.retentionRate])
    );
    setExported(true);
    setTimeout(() => setExported(false), 4000);
  };

  return (
    <AppShell
      breadcrumbLabel="Reports & Analytics"
      activeNav="reports"
      showGlobalSearch={false}
      showNotifications={false}
      showProfileDropdown={false}
      headerRight={
        <div className="flex items-center gap-2">
          <select
            aria-label="Report period"
            value={period}
            onChange={(e) => setPeriod(e.target.value as ReportPeriod)}
            className="rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-body-sm text-light-on-surface"
          >
            <option value="Q4 2026">Q4 2026</option>
            <option value="Full Year 2026">Full Year 2026</option>
          </select>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span>Export CSV Report</span>
          </button>
        </div>
      }
    >
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Reports &amp; Workforce Analytics
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Employee distribution, attendance consistency, leave utilization, and joining trends (
            {period}).
          </p>
        </div>

        {exported && (
          <div
            role="status"
            className="rounded-md p-gutter-md bg-success-container text-on-success-container border border-success/30 flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              check_circle
            </span>
            <p className="font-title text-title-sm">Analytics Report ({period}) exported to CSV.</p>
          </div>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
          {/* Attendance & Leave Utilization */}
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Leave Utilization by Category
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {leaveStats.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-body-sm mb-1">
                    <span>{item.label}</span>
                    <span className="tabular-nums font-medium">{item.pct}% utilized</span>
                  </div>
                  <div className="h-2.5 bg-light-surface-container rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} transition-all duration-200`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Employee Joining Trends */}
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Quarterly Joining Trends (2026)
            </h2>
            <div className="h-40 flex items-end justify-between gap-4 pt-4 border-b border-light-outline-variant/50">
              {joiningTrends.map((q) => (
                <div
                  key={q.label}
                  className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                >
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      q.active ? 'text-light-secondary font-semibold' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {q.count}
                  </span>
                  <div className={`w-full max-w-[44px] ${q.opacity} rounded-t ${q.height}`} />
                  <span className={`font-label text-label-sm ${q.active ? 'font-semibold' : ''}`}>
                    {q.label}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* Department Headcount & Attendance Summary Table */}
        <section className="bg-light-surface border border-light-outline-variant/60 rounded-md shadow-sm overflow-hidden">
          <header className="px-gutter-lg py-gutter-md border-b border-light-outline-variant/60">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Department-wise Headcount &amp; Attendance
            </h2>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
                <tr>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Department
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Headcount
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Attendance Rate
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Retention
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40">
                {departments.map((dept) => (
                  <tr key={dept.id}>
                    <td className="px-gutter-md py-3 font-title text-title-sm text-light-on-surface">
                      {dept.name}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm tabular-nums">
                      {dept.staffCount}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-success tabular-nums">
                      {dept.attendanceRate}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm tabular-nums">
                      {dept.retentionRate}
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
