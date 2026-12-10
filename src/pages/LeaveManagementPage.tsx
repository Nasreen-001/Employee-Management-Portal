import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useHr } from '../context/HrContext';
import type { LeaveStatus } from '../types/hr';

export function LeaveManagementPage() {
  const { leaveRequests, submitLeaveRequest } = useHr();

  const [leaveType, setLeaveType] = useState('Annual Leave');
  const [startDate, setStartDate] = useState('2026-12-22');
  const [endDate, setEndDate] = useState('2026-12-24');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const historyItems = leaveRequests.filter((r) => r.isSelfHistory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitLeaveRequest({
      type: leaveType,
      startDate,
      endDate,
      reason: reason || 'Scheduled time off',
    });
    setReason('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const getBadgeClass = (status: LeaveStatus) => {
    if (status === 'Approved') return 'bg-success-container text-on-success-container';
    if (status === 'Rejected') return 'bg-light-error-container text-light-on-error-container';
    return 'bg-warning-container text-on-warning-container';
  };

  return (
    <AppShell breadcrumbLabel="Leave Management" activeNav="leave-management">
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Leave Management</h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            View available leave balances, submit new time-off requests, and track approval status.
          </p>
        </div>

        {/* Leave Balance Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
            <p className="font-title text-title-md text-light-on-surface-variant">
              Annual Leave Balance
            </p>
            <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
              14 Days
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1 tabular-nums">
              6 used of 20 annual allocation
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
            <p className="font-title text-title-md text-light-on-surface-variant">
              Sick Leave Balance
            </p>
            <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-1">
              8 Days
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1 tabular-nums">
              2 used of 10 annual allocation
            </p>
          </article>
          <article className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
            <p className="font-title text-title-md text-light-on-surface-variant">
              Personal / Floating
            </p>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">
              4 Days
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1 tabular-nums">
              1 used of 5 annual allocation
            </p>
          </article>
        </section>

        {/* Apply for Leave + Leave History */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
          {/* Apply for Leave Form */}
          <article className="lg:col-span-5 bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">Apply for Leave</h2>
            {submitted && (
              <div
                role="alert"
                className="rounded p-3 bg-success-container text-on-success-container font-body text-body-sm"
              >
                Leave request submitted and routed to your manager for approval.
              </div>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Leave Type</span>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                >
                  <option>Annual Leave</option>
                  <option>Sick Leave</option>
                  <option>Personal Leave</option>
                  <option>Parental Leave</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Start Date
                  </span>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">End Date</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                    className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Reason for Leave
                </span>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Provide brief context for your manager..."
                  required
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
              >
                Submit Leave Request
              </button>
            </form>
          </article>

          {/* Leave History Table */}
          <article className="lg:col-span-7 bg-light-surface border border-light-outline-variant/60 rounded-md shadow-sm overflow-hidden flex flex-col">
            <header className="px-gutter-lg py-gutter-md border-b border-light-outline-variant/60">
              <h2 className="font-title text-title-lg text-light-on-surface">Leave History</h2>
            </header>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
                  <tr>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Type
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Dates
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Days
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/40">
                  {historyItems.map((item) => (
                    <tr key={item.id}>
                      <td className="px-gutter-md py-3 font-title text-title-sm text-light-on-surface">
                        {item.type}
                      </td>
                      <td className="px-gutter-md py-3 font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {item.dateLabel}
                      </td>
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface tabular-nums">
                        {item.days}
                      </td>
                      <td className="px-gutter-md py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${getBadgeClass(
                            item.status
                          )}`}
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
        </section>
      </main>
    </AppShell>
  );
}
