import React, { useState } from 'react';
import { useHr } from '../context/HrContext';
import type { UserRole } from '../types/hr';

type AuthView = 'login' | 'forgot' | 'reset';

const EMAIL_BY_ROLE: Record<UserRole, string> = {
  Admin: 'priya.nair@nexushr.io',
  'HR Manager': 'hr.ops@nexushr.io',
  Employee: 'elena.rostova@nexushr.io',
};

export function LoginPage() {
  const { login, role: initialRole } = useHr();

  const [view, setView] = useState<AuthView>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  const [email, setEmail] = useState<string>(EMAIL_BY_ROLE[initialRole] || 'priya.nair@nexushr.io');
  const [password, setPassword] = useState<string>('NexusHR#2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [emailError, setEmailError] = useState(false);

  const [forgotEmail, setForgotEmail] = useState('priya.nair@nexushr.io');
  const [resetPass1, setResetPass1] = useState('NexusHR#2026!');
  const [resetPass2, setResetPass2] = useState('NexusHR#2026!');

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    title: string;
    msg: string;
  } | null>(null);

  const switchAuthView = (nextView: AuthView) => {
    setView(nextView);
    setFeedback(null);
    setEmailError(false);
  };

  const handleSelectRole = (nextRole: UserRole) => {
    setSelectedRole(nextRole);
    setEmail(EMAIL_BY_ROLE[nextRole]);
    setEmailError(false);
    setFeedback(null);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed.includes('@') || trimmed.length < 5) {
      setEmailError(true);
      setFeedback({
        type: 'error',
        title: 'Invalid credentials',
        msg: 'Please enter a valid corporate email address.',
      });
      return;
    }
    setEmailError(false);
    setFeedback({
      type: 'success',
      title: 'Authenticated',
      msg: 'Redirecting to Main Dashboard...',
    });
    setTimeout(() => {
      login(selectedRole);
    }, 350);
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = forgotEmail.trim();
    if (!trimmed.includes('@')) {
      setFeedback({
        type: 'error',
        title: 'Invalid email',
        msg: 'Enter a valid corporate email address.',
      });
      return;
    }
    setFeedback({
      type: 'success',
      title: 'Reset link dispatched',
      msg: `A password reset link has been sent to ${trimmed}.`,
    });
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (resetPass1 !== resetPass2) {
      setFeedback({
        type: 'error',
        title: 'Passwords do not match',
        msg: 'Ensure both password fields match exactly.',
      });
      return;
    }
    if (resetPass1.length < 12) {
      setFeedback({
        type: 'error',
        title: 'Password too short',
        msg: 'Choose a strong password with at least 12 characters.',
      });
      return;
    }
    setFeedback({
      type: 'success',
      title: 'Password updated',
      msg: 'Your password has been updated. You can now sign in.',
    });
  };

  const passwordValid = resetPass1.length >= 12 && /[A-Z]/.test(resetPass1) && /\d/.test(resetPass1);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-light-background text-light-on-surface">
      {/* Left Enterprise Brand Panel */}
      <aside className="lg:col-span-5 bg-light-primary text-light-on-primary p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-10 h-10 rounded bg-light-secondary flex items-center justify-center text-light-on-secondary shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              hub
            </span>
          </div>
          <div>
            <p className="font-headline text-title-lg text-light-on-primary">NexusHR</p>
            <p className="font-body text-body-sm text-light-on-primary-container">
              Enterprise People Operations
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md max-w-md">
          <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              verified_user
            </span>
            <span>SOC 2 Type II · SSO Enabled</span>
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
            Unified workforce operations for modern IT teams.
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
            Manage employee records, daily attendance, leave approvals, and payroll summaries from
            one secure enterprise workspace.
          </p>

          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-on-primary/15">
            <div>
              <p className="font-headline text-headline-sm text-light-on-primary tabular-nums">
                1,248
              </p>
              <p className="font-body text-body-sm text-light-on-primary-container">Active Staff</p>
            </div>
            <div>
              <p className="font-headline text-headline-sm text-light-on-primary tabular-nums">
                98.4%
              </p>
              <p className="font-body text-body-sm text-light-on-primary-container">Attendance</p>
            </div>
            <div>
              <p className="font-headline text-headline-sm text-light-on-primary tabular-nums">
                12
              </p>
              <p className="font-body text-body-sm text-light-on-primary-container">Departments</p>
            </div>
          </div>
        </div>

        <p className="font-body text-body-sm text-light-on-primary-container">
          © 2026 NexusHR Technologies Inc. All rights reserved.
        </p>
      </aside>

      {/* Right Authentication Workspace */}
      <main className="lg:col-span-7 flex items-center justify-center p-gutter-md lg:p-gutter-xl">
        <div className="w-full max-w-md flex flex-col gap-gutter-lg">
          {/* Auth View Switcher */}
          <div
            className="bg-light-surface-container p-1 rounded grid grid-cols-3 gap-1"
            role="tablist"
            aria-label="Authentication views"
          >
            {(
              [
                { id: 'login', label: 'Sign In' },
                { id: 'forgot', label: 'Forgot Password' },
                { id: 'reset', label: 'Reset Password' },
              ] as { id: AuthView; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={view === tab.id}
                onClick={() => switchAuthView(tab.id)}
                className={`py-2 px-3 rounded font-label text-label-md transition-colors duration-120 whitespace-nowrap ${
                  view === tab.id
                    ? 'bg-light-surface text-light-on-surface shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div
              role="alert"
              className={`rounded-md p-gutter-md border flex items-start gap-gutter-sm ${
                feedback.type === 'success'
                  ? 'bg-success-container text-on-success-container border-success/30'
                  : 'bg-light-error-container text-light-on-error-container border-light-error/30'
              }`}
            >
              <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                {feedback.type === 'success' ? 'check_circle' : 'error'}
              </span>
              <div className="flex-1">
                <p className="font-title text-title-sm">{feedback.title}</p>
                <p className="font-body text-body-sm mt-0.5">{feedback.msg}</p>
              </div>
            </div>
          )}

          {/* VIEW 1: LOGIN */}
          {view === 'login' && (
            <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Sign in to NexusHR
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Enter your corporate credentials to access the portal.
                </p>
              </div>

              {/* Role Preview Selector */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Sign in as role (Demo)
                </span>
                <div className="grid grid-cols-3 gap-gutter-sm">
                  {(['Admin', 'HR Manager', 'Employee'] as UserRole[]).map((roleOption) => {
                    const active = selectedRole === roleOption;
                    return (
                      <button
                        key={roleOption}
                        type="button"
                        onClick={() => handleSelectRole(roleOption)}
                        className={`py-2 px-3 rounded border font-label text-label-md text-center whitespace-nowrap transition-colors ${
                          active
                            ? 'border-light-secondary bg-light-secondary-container text-light-on-secondary-container'
                            : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:bg-light-surface-container-low'
                        }`}
                      >
                        {roleOption}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleLogin} className="flex flex-col gap-gutter-md" noValidate>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Work Email
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@nexushr.io"
                      required
                      className="w-full rounded border border-light-outline-variant bg-light-surface pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                  </div>
                  {emailError && (
                    <span className="font-body text-body-sm text-light-error" role="alert">
                      Please enter a valid corporate email address.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface">
                      Password
                    </span>
                    <button
                      type="button"
                      onClick={() => switchAuthView('forgot')}
                      className="font-label text-label-md text-light-secondary hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full rounded border border-light-outline-variant bg-light-surface pl-10 pr-10 py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={keepSignedIn}
                      onChange={(e) => setKeepSignedIn(e.target.checked)}
                      className="rounded border-light-outline-variant text-light-primary focus:ring-light-secondary"
                    />
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Keep me signed in for 14 days
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-120"
                >
                  <span>Sign In to Portal</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-light-outline-variant/60" />
                <span className="px-3 font-label text-label-sm text-light-on-surface-variant">
                  OR CONTINUE WITH
                </span>
                <div className="flex-grow border-t border-light-outline-variant/60" />
              </div>

              <button
                type="button"
                onClick={() => login(selectedRole)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-120"
              >
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary"
                  aria-hidden="true"
                >
                  domain
                </span>
                <span>Single Sign-On (Okta / Azure AD)</span>
              </button>
            </section>
          )}

          {/* VIEW 2: FORGOT PASSWORD */}
          {view === 'forgot' && (
            <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Reset your password
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Enter your work email and we will send a secure verification link.
                </p>
              </div>

              <form onSubmit={handleForgot} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Work Email
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      required
                      className="w-full rounded border border-light-outline-variant bg-light-surface pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                    />
                  </div>
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-120"
                >
                  <span>Send Reset Link</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchAuthView('login')}
                  className="w-full text-center font-label text-label-md text-light-secondary hover:underline"
                >
                  Back to Sign In
                </button>
              </form>
            </section>
          )}

          {/* VIEW 3: RESET PASSWORD */}
          {view === 'reset' && (
            <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Create new password
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Choose a strong password with at least 12 characters, including a symbol.
                </p>
              </div>

              <form onSubmit={handleReset} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    New Password
                  </span>
                  <input
                    type="password"
                    value={resetPass1}
                    onChange={(e) => setResetPass1(e.target.value)}
                    required
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Confirm New Password
                  </span>
                  <input
                    type="password"
                    value={resetPass2}
                    onChange={(e) => setResetPass2(e.target.value)}
                    required
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                  />
                </label>

                <div className="bg-light-surface-container-low rounded p-gutter-sm flex flex-col gap-1">
                  <p
                    className={`font-label text-label-sm flex items-center gap-1.5 ${
                      passwordValid ? 'text-success' : 'text-warning'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {passwordValid ? 'check_circle' : 'info'}
                    </span>
                    Minimum 12 characters, uppercase, number, and special character met
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-120"
                >
                  <span>Update Password</span>
                </button>
              </form>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
