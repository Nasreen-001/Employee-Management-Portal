import React, { useEffect, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useHr } from '../context/HrContext';
import type { EmployeeStatus } from '../types/hr';

export function EditEmployeePage() {
  const { selectedEmployee, updateEmployee, navigate } = useHr();

  const [name, setName] = useState(selectedEmployee.name);
  const [email, setEmail] = useState(selectedEmployee.email);
  const [phone, setPhone] = useState(selectedEmployee.phone);
  const [dept, setDept] = useState(selectedEmployee.dept);
  const [roleTitle, setRoleTitle] = useState(selectedEmployee.role);
  const [manager, setManager] = useState(selectedEmployee.manager);
  const [joinedIso, setJoinedIso] = useState(selectedEmployee.joinedIso);
  const [status, setStatus] = useState<EmployeeStatus>(selectedEmployee.status);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(selectedEmployee.name);
    setEmail(selectedEmployee.email);
    setPhone(selectedEmployee.phone);
    setDept(selectedEmployee.dept);
    setRoleTitle(selectedEmployee.role);
    setManager(selectedEmployee.manager);
    setJoinedIso(selectedEmployee.joinedIso);
    setStatus(selectedEmployee.status);
    setSaved(false);
  }, [selectedEmployee]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateEmployee(selectedEmployee.id, {
      name: name.trim() || selectedEmployee.name,
      email: email.trim() || selectedEmployee.email,
      phone: phone.trim() || selectedEmployee.phone,
      dept,
      role: roleTitle.trim() || selectedEmployee.role,
      manager,
      joinedIso,
      status,
    });
    setSaved(true);
  };

  return (
    <AppShell
      breadcrumbLabel={`Edit ${selectedEmployee.id}`}
      activeNav="employees"
      backLink={{ label: 'Back to Profile', page: 'employee-profile', employeeId: selectedEmployee.id }}
      showGlobalSearch={false}
      showNotifications={false}
      showProfileDropdown={false}
      headerRight={
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
          Editing: {selectedEmployee.id}
        </span>
      }
    >
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-4xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Edit Employee Details
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Update role, department, contact details, or employment status for{' '}
            {selectedEmployee.name}.
          </p>
        </div>

        {saved && (
          <div
            role="alert"
            className="rounded-md p-gutter-md border bg-success-container text-on-success-container border-success/30 flex items-center justify-between gap-gutter-sm"
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                check_circle
              </span>
              <p className="font-title text-title-sm">
                Changes saved to employee record {selectedEmployee.id}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('employee-profile', selectedEmployee.id)}
              className="px-3 py-1 rounded bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap"
            >
              View Profile
            </button>
          </div>
        )}

        <form
          onSubmit={handleSave}
          className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"
        >
          <div className="flex items-center gap-gutter-md pb-gutter-md border-b border-light-outline-variant/40">
            <Avatar
              src={selectedEmployee.avatar}
              name={selectedEmployee.name}
              className="w-16 h-16"
            />
            <div>
              <p className="font-title text-title-lg text-light-on-surface">{name}</p>
              <p className="font-mono text-mono-sm text-light-on-surface-variant">
                {selectedEmployee.id}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Full Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Work Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Phone Number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Department</span>
              <select
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Engineering</option>
                <option>Product</option>
                <option>Design</option>
                <option>Infrastructure</option>
                <option>Human Resources</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Designation</span>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Reporting Manager
              </span>
              <select
                value={manager}
                onChange={(e) => setManager(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Priya Nair</option>
                <option>Marcus Vance</option>
                <option>David Chen</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Joining Date</span>
              <input
                type="date"
                value={joinedIso}
                onChange={(e) => setJoinedIso(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Employment Status
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as EmployeeStatus)}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Probation">Probation</option>
                <option value="Terminated">Terminated</option>
              </select>
            </label>
          </div>

          <footer className="pt-gutter-md border-t border-light-outline-variant/40 flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('employee-profile', selectedEmployee.id)}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
            >
              Discard Changes
            </button>
            <button
              type="submit"
              className="px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
            >
              Save Changes
            </button>
          </footer>
        </form>
      </main>
    </AppShell>
  );
}
