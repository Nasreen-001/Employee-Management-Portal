import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useHr } from '../context/HrContext';
import type { EmployeeStatus } from '../types/hr';

export function AddEmployeePage() {
  const { employees, addEmployee, navigate } = useHr();

  const nextNum = 1046 + Math.max(0, employees.length - 6);
  const [empId, setEmpId] = useState(`EMP-${nextNum}`);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dept, setDept] = useState('Engineering');
  const [roleTitle, setRoleTitle] = useState('');
  const [joinedIso, setJoinedIso] = useState('2026-12-15');
  const [manager, setManager] = useState('Priya Nair (VP of People & Engineering Ops)');
  const [status, setStatus] = useState<EmployeeStatus>('Active');
  const [avatarPreview, setAvatarPreview] = useState<string>('');

  const [errors, setErrors] = useState<{ name?: boolean; email?: boolean }>({});
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    title: string;
    msg: string;
  } | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const nextErrors = {
      name: !trimmedName,
      email: !trimmedEmail.includes('@'),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email) {
      setFeedback({
        type: 'error',
        title: 'Validation failed',
        msg: 'Please complete all required fields before saving.',
      });
      return;
    }

    addEmployee({
      id: empId.trim() || `EMP-${nextNum}`,
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim() || '+1 (415) 555-0199',
      dept,
      role: roleTitle.trim() || 'Software Engineer',
      joined: '',
      joinedIso,
      status,
      manager: manager.split('(')[0].trim(),
      avatar: avatarPreview || '',
    });

    setFeedback({
      type: 'success',
      title: 'Employee record created',
      msg: `${trimmedName} (${empId}) has been added to the directory.`,
    });
  };

  return (
    <AppShell
      breadcrumbLabel="Add New Employee"
      activeNav="employees"
      backLink={{ label: 'Back to Directory', page: 'employees' }}
      showGlobalSearch={false}
      showNotifications={false}
    >
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-4xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Add New Employee
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Onboard a new team member into the NexusHR enterprise directory.
          </p>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div
            role="alert"
            className={`rounded-md p-gutter-md border flex items-center justify-between gap-gutter-sm ${
              feedback.type === 'success'
                ? 'bg-success-container text-on-success-container border-success/30'
                : 'bg-light-error-container text-light-on-error-container border-light-error/30'
            }`}
          >
            <div className="flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                {feedback.type === 'success' ? 'check_circle' : 'error'}
              </span>
              <div>
                <p className="font-title text-title-sm">{feedback.title}</p>
                <p className="font-body text-body-sm mt-0.5">{feedback.msg}</p>
              </div>
            </div>
            {feedback.type === 'success' && (
              <button
                type="button"
                onClick={() => navigate('employees')}
                className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap shrink-0"
              >
                View Directory
              </button>
            )}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"
        >
          {/* Profile Picture Upload */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md pb-gutter-md border-b border-light-outline-variant/40">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Uploaded employee preview"
                className="w-20 h-20 rounded-full object-cover border border-light-outline-variant shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface-variant border border-light-outline-variant shrink-0">
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  person
                </span>
              </div>
            )}
            <div className="flex flex-col gap-1">
              <p className="font-title text-title-md text-light-on-surface">Profile Picture</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                PNG or JPG up to 5MB. Recommended 400×400px.
              </p>
              <div className="mt-1">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low font-label text-label-md text-light-on-surface cursor-pointer">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    upload
                  </span>
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Personal & Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Employee ID *</span>
              <input
                type="text"
                value={empId}
                onChange={(e) => setEmpId(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Full Name *</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Jordan Patel"
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
              {errors.name && (
                <span className="font-body text-body-sm text-light-error">
                  Full name is required.
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Work Email *</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan.patel@nexushr.io"
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
              {errors.email && (
                <span className="font-body text-body-sm text-light-error">
                  Valid corporate email is required.
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Phone Number *</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (415) 555-0199"
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>
          </div>

          {/* Role & Organization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant/40">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Department *</span>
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
              <span className="font-label text-label-md text-light-on-surface">Designation *</span>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g., Senior Software Engineer"
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Joining Date *</span>
              <input
                type="date"
                value={joinedIso}
                onChange={(e) => setJoinedIso(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Reporting Manager *
              </span>
              <select
                value={manager}
                onChange={(e) => setManager(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
              >
                <option>Priya Nair (VP of People &amp; Engineering Ops)</option>
                <option>Marcus Vance (Principal Systems Engineer)</option>
                <option>David Chen (Lead Product Manager)</option>
              </select>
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
                <option value="Probation">Probation</option>
                <option value="Contract">Contract</option>
              </select>
            </label>
          </div>

          <footer className="pt-gutter-md border-t border-light-outline-variant/40 flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('employees')}
              className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
            >
              Create Employee Record
            </button>
          </footer>
        </form>
      </main>
    </AppShell>
  );
}
