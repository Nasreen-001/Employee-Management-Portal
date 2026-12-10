import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useHr } from '../context/HrContext';

function formatCurrency(amount: number) {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function PayrollDashboardPage() {
  const { payroll, payrollDisbursed, runMonthlyPayroll, navigate } = useHr();
  const [batchBanner, setBatchBanner] = useState(false);

  const handleRunPayroll = () => {
    runMonthlyPayroll();
    setBatchBanner(true);
    setTimeout(() => setBatchBanner(false), 5000);
  };

  return (
    <AppShell
      breadcrumbLabel="Payroll Dashboard"
      activeNav="payroll"
      showGlobalSearch={false}
      showNotifications={false}
      showProfileDropdown={false}
      headerRight={
        <button
          type="button"
          onClick={handleRunPayroll}
          className="px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container whitespace-nowrap shrink-0"
        >
          <span>{payrollDisbursed ? 'Payroll Run Completed' : 'Run Monthly Payroll'}</span>
        </button>
      }
    >
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Clear Demonstration Data Banner */}
        <div
          className="rounded-md p-gutter-md bg-info-container text-on-info-container border border-info/30 flex items-center gap-gutter-sm"
          role="note"
        >
          <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
            info
          </span>
          <p className="font-body text-body-md">
            <strong>Demonstration Data Notice:</strong> All salary, allowance, tax deduction, and
            disbursement figures shown below are sample demonstration data for UI architecture
            review.
          </p>
        </div>

        {batchBanner && (
          <div
            role="status"
            className="rounded-md p-gutter-md bg-success-container text-on-success-container border border-success/30 flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
              check_circle
            </span>
            <p className="font-title text-title-sm">
              December 2026 Payroll Batch Run completed. All pending salary records marked as
              Processed.
            </p>
          </div>
        )}

        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Payroll Overview — Dec 2026
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Monthly payroll summary, compensation breakdown, and disbursement status.
          </p>
        </div>

        {/* Monthly Payroll Summary KPIs */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
            <p className="font-title text-title-md text-light-on-surface-variant">
              Total Gross Payroll
            </p>
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
              $11,482,400
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              1,248 salaried staff
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
            <p className="font-title text-title-md text-light-on-surface-variant">
              Total Allowances
            </p>
            <p className="font-headline text-headline-md text-light-secondary tabular-nums mt-1">
              $1,124,000
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              Housing, commute &amp; remote stipends
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
            <p className="font-title text-title-md text-light-on-surface-variant">
              Tax &amp; Deductions
            </p>
            <p className="font-headline text-headline-md text-warning tabular-nums mt-1">
              $2,845,600
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              Withholding, 401(k) &amp; health
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
            <p className="font-title text-title-md text-light-on-surface-variant">
              Net Disbursement
            </p>
            <p className="font-headline text-headline-md text-success tabular-nums mt-1">
              $9,760,800
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              {payrollDisbursed ? 'Disbursed Dec 10, 2026' : 'Scheduled Dec 28, 2026'}
            </p>
          </article>
        </section>

        {/* Employee Salary Records Table */}
        <section className="bg-light-surface border border-light-outline-variant/60 rounded-md shadow-sm overflow-hidden">
          <header className="px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Employee Salary Records (Sample Data)
            </h2>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
                <tr>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Employee
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Basic Salary
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Allowances
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Deductions
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Net Salary
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40">
                {payroll.map((rec) => (
                  <tr
                    key={rec.id}
                    onClick={() => navigate('employee-profile', rec.employeeId)}
                    className="cursor-pointer hover:bg-light-surface-container-low/60 transition-colors"
                  >
                    <td className="px-gutter-md py-3 font-title text-title-sm text-light-on-surface">
                      {rec.employeeName}{' '}
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        ({rec.employeeId})
                      </span>
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {formatCurrency(rec.basicSalary)}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-secondary tabular-nums">
                      +{formatCurrency(rec.allowances)}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-error tabular-nums">
                      -{formatCurrency(rec.deductions)}
                    </td>
                    <td className="px-gutter-md py-3 font-mono text-mono-sm font-semibold text-light-on-surface tabular-nums">
                      {formatCurrency(rec.netSalary)}
                    </td>
                    <td className="px-gutter-md py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
                          rec.status === 'Processed'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        {rec.status}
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
