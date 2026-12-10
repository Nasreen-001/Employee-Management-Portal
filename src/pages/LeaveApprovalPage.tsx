import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useHr } from '../context/HrContext';

export function LeaveApprovalPage() {
  const { leaveRequests, decideLeaveRequest } = useHr();
  const [toast, setToast] = useState<string | null>(null);

  const pendingRequests = leaveRequests.filter((r) => r.status === 'Pending');

  const handleDecision = (id: string, name: string, decision: 'Approved' | 'Rejected') => {
    decideLeaveRequest(id, decision);
    setToast(`${decision} leave request for ${name}.`);
  };

  return (
    <AppShell breadcrumbLabel="Leave Approval Queue" activeNav="leave-approval">
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Leave Approvals</h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Review pending team time-off requests and approve or reject with one click.
          </p>
        </div>

        {toast && (
          <div
            role="status"
            className="rounded-md p-gutter-md border bg-light-surface border-light-secondary text-light-on-surface shadow-sm flex items-center gap-gutter-sm"
          >
            <span
              className="material-symbols-outlined text-[20px] text-light-secondary"
              aria-hidden="true"
            >
              info
            </span>
            <p className="font-title text-title-sm">{toast}</p>
          </div>
        )}

        {pendingRequests.length === 0 ? (
          <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-12 text-center flex flex-col items-center gap-gutter-sm shadow-sm">
            <span
              className="material-symbols-outlined text-[40px] text-success"
              aria-hidden="true"
            >
              task_alt
            </span>
            <h2 className="font-title text-title-lg text-light-on-surface">
              All leave requests reviewed
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              There are currently no pending time-off requests awaiting manager approval.
            </p>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            {pendingRequests.map((req) => (
              <article
                key={req.id}
                className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
              >
                <div>
                  <header className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-gutter-sm">
                      <Avatar src={req.avatar} name={req.employeeName} className="w-10 h-10" />
                      <div>
                        <h2 className="font-title text-title-md text-light-on-surface">
                          {req.employeeName}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {req.employeeDeptRole}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm whitespace-nowrap">
                      Pending
                    </span>
                  </header>

                  <div className="mt-4 p-3 rounded bg-light-surface-container-low flex flex-col gap-1">
                    <p className="font-title text-title-sm text-light-on-surface">
                      {req.type} · {req.days} Day{req.days > 1 ? 's' : ''}
                    </p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {req.dateLabel}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      {req.reason}
                    </p>
                  </div>
                </div>

                <footer className="flex items-center justify-end gap-2 pt-2 border-t border-light-outline-variant/40">
                  <button
                    type="button"
                    onClick={() => handleDecision(req.id, req.employeeName, 'Rejected')}
                    className="px-3 py-1.5 rounded border border-light-error text-light-error font-label text-label-md hover:bg-light-error-container/40"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(req.id, req.employeeName, 'Approved')}
                    className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
                  >
                    Approve
                  </button>
                </footer>
              </article>
            ))}
          </section>
        )}
      </main>
    </AppShell>
  );
}
