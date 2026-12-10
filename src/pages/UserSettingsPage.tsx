import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useHr } from '../context/HrContext';
import type { PortalSettings } from '../types/hr';

type SettingsTab = 'company' | 'roles' | 'notifications';

export function UserSettingsPage() {
  const { settings, updateSettings } = useHr();
  const [draft, setDraft] = useState<PortalSettings>(settings);
  const [activeTab, setActiveTab] = useState<SettingsTab>('company');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    updateSettings(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 4000);
  };

  const togglePermission = (id: string, key: 'admin' | 'hrManager') => {
    setDraft((prev) => ({
      ...prev,
      permissions: prev.permissions.map((p) => (p.id === id ? { ...p, [key]: !p[key] } : p)),
    }));
  };

  return (
    <AppShell
      breadcrumbLabel="Settings"
      activeNav="settings"
      showGlobalSearch={false}
      showNotifications={false}
      showProfileDropdown={false}
      headerRight={
        <button
          type="button"
          onClick={handleSave}
          className="px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container whitespace-nowrap shrink-0"
        >
          Save Preferences
        </button>
      }
    >
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-5xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Portal &amp; Account Settings
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Configure company profile, role permissions, personal preferences, and notification
            alerts.
          </p>
        </div>

        {savedNotice && (
          <div
            role="status"
            className="rounded-md p-gutter-md bg-success-container text-on-success-container font-title text-title-sm"
          >
            Settings updated successfully.
          </div>
        )}

        {/* Tabs */}
        <div
          className="flex flex-wrap gap-2 border-b border-light-outline-variant/60 pb-2"
          role="tablist"
        >
          {(
            [
              { id: 'company', label: 'Company Settings' },
              { id: 'roles', label: 'Roles & Permissions' },
              { id: 'notifications', label: 'Notifications' },
            ] as { id: SettingsTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded font-label text-label-md whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Company & Profile */}
        {activeTab === 'company' && (
          <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Company Name</span>
              <input
                type="text"
                value={draft.companyName}
                onChange={(e) => setDraft((d) => ({ ...d, companyName: e.target.value }))}
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Primary Timezone
              </span>
              <select
                value={draft.timezone}
                onChange={(e) => setDraft((d) => ({ ...d, timezone: e.target.value }))}
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              >
                <option>America/Los_Angeles (PST)</option>
                <option>America/New_York (EST)</option>
                <option>Europe/London (GMT)</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Standard Work Hours
              </span>
              <input
                type="text"
                value={draft.workHours}
                onChange={(e) => setDraft((d) => ({ ...d, workHours: e.target.value }))}
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Payroll Currency
              </span>
              <select
                value={draft.currency}
                onChange={(e) => setDraft((d) => ({ ...d, currency: e.target.value }))}
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md"
              >
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
            </label>
          </section>
        )}

        {/* Tab 2: Roles & Permissions */}
        {activeTab === 'roles' && (
          <section className="bg-light-surface border border-light-outline-variant/60 rounded-md shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
                <tr>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Capability
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Admin
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    HR Manager
                  </th>
                  <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                    Employee
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40">
                {draft.permissions.map((perm) => (
                  <tr key={perm.id}>
                    <td className="px-gutter-md py-3 font-body text-body-md">{perm.label}</td>
                    <td className="px-gutter-md py-3">
                      <input
                        type="checkbox"
                        checked={perm.admin}
                        onChange={() => togglePermission(perm.id, 'admin')}
                        aria-label={`${perm.label} for Admin`}
                        className="rounded text-light-primary"
                      />
                    </td>
                    <td className="px-gutter-md py-3">
                      <input
                        type="checkbox"
                        checked={perm.hrManager}
                        onChange={() => togglePermission(perm.id, 'hrManager')}
                        aria-label={`${perm.label} for HR Manager`}
                        className="rounded text-light-primary"
                      />
                    </td>
                    <td className="px-gutter-md py-3">
                      <input
                        type="checkbox"
                        checked={perm.employee}
                        disabled
                        aria-label={`${perm.label} for Employee`}
                        className="rounded opacity-40"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Tab 3: Notifications */}
        {activeTab === 'notifications' && (
          <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <label className="flex items-center justify-between py-2 border-b border-light-outline-variant/40 cursor-pointer">
              <div>
                <p className="font-title text-title-sm text-light-on-surface">
                  Leave Request Alerts
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Receive email and in-app alerts when team members submit leave.
                </p>
              </div>
              <input
                type="checkbox"
                checked={draft.notifications.leaveAlerts}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    notifications: { ...d.notifications, leaveAlerts: e.target.checked },
                  }))
                }
                className="rounded text-light-primary"
              />
            </label>
            <label className="flex items-center justify-between py-2 cursor-pointer">
              <div>
                <p className="font-title text-title-sm text-light-on-surface">
                  Monthly Payroll Reminders
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Notify 48 hours before monthly payroll lock deadline.
                </p>
              </div>
              <input
                type="checkbox"
                checked={draft.notifications.payrollReminders}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    notifications: { ...d.notifications, payrollReminders: e.target.checked },
                  }))
                }
                className="rounded text-light-primary"
              />
            </label>
          </section>
        )}
      </main>
    </AppShell>
  );
}
