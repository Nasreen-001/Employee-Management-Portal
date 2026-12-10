import React, { useEffect, useRef, useState } from 'react';
import { useHr } from '../context/HrContext';
import type { PageId, UserRole } from '../types/hr';
import { Avatar } from './Avatar';

interface AppShellProps {
  breadcrumbLabel: string;
  activeNav: PageId;
  backLink?: { label: string; page: PageId; employeeId?: string };
  headerRight?: React.ReactNode;
  showGlobalSearch?: boolean;
  showNotifications?: boolean;
  showProfileDropdown?: boolean;
  children: React.ReactNode;
}

interface NavItem {
  id: PageId;
  label: string;
  icon: string;
  restricted?: boolean;
  badgeCount?: number;
}

export function AppShell({
  breadcrumbLabel,
  activeNav,
  backLink,
  headerRight,
  showGlobalSearch = true,
  showNotifications = true,
  showProfileDropdown = true,
  children,
}: AppShellProps) {
  const {
    role,
    setRole,
    navigate,
    logout,
    activeUser,
    employees,
    notifications,
    markAllNotificationsRead,
    pendingApprovalCount,
  } = useHr();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(target)) setProfileOpen(false);
      if (searchRef.current && !searchRef.current.contains(target)) setSearchFocused(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'employees', label: 'Employees', icon: 'groups' },
    { id: 'attendance', label: 'Attendance', icon: 'schedule' },
    { id: 'leave-management', label: 'Leave Requests', icon: 'event_available' },
    {
      id: 'leave-approval',
      label: 'Leave Approvals',
      icon: 'fact_check',
      restricted: true,
      badgeCount: pendingApprovalCount,
    },
    { id: 'departments', label: 'Departments', icon: 'apartment', restricted: true },
    { id: 'payroll', label: 'Payroll', icon: 'payments', restricted: true },
    { id: 'reports', label: 'Reports', icon: 'bar_chart', restricted: true },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = searchQuery.trim()
    ? employees
        .filter(
          (e) =>
            e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.dept.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.role.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    navigate(page);
  };

  return (
    <div className="min-h-screen flex bg-light-background text-light-on-surface">
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-light-scrim/40 z-30 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Collapsible Left Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 ${
          desktopCollapsed ? 'lg:w-[72px]' : 'w-64'
        } min-h-screen bg-light-primary text-light-on-primary flex flex-col justify-between transition-all duration-200 shrink-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-16 px-gutter-md flex items-center justify-between border-b border-light-on-primary/10">
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-gutter-sm overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
            >
              <div className="w-9 h-9 rounded bg-light-secondary flex items-center justify-center text-light-on-secondary shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  hub
                </span>
              </div>
              {!desktopCollapsed && (
                <span className="font-headline text-title-lg text-light-on-primary whitespace-nowrap">
                  NexusHR
                </span>
              )}
            </button>
          </div>

          <nav className="p-gutter-sm flex flex-col gap-1" aria-label="Main navigation">
            {navItems
              .filter((item) => !(role === 'Employee' && item.restricted))
              .map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    title={desktopCollapsed ? item.label : undefined}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-120 whitespace-nowrap ${
                      isActive
                        ? 'bg-light-primary-container text-light-on-primary'
                        : 'text-light-on-primary-container hover:bg-light-primary-container/60 hover:text-light-on-primary'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm min-w-0">
                      <span
                        className="material-symbols-outlined text-[20px] shrink-0"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      {!desktopCollapsed && <span className="truncate">{item.label}</span>}
                    </span>
                    {!desktopCollapsed && typeof item.badgeCount === 'number' && (
                      <span className="px-2 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm tabular-nums shrink-0">
                        {item.badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
          </nav>
        </div>

        <div className="p-gutter-sm border-t border-light-on-primary/10">
          <button
            type="button"
            onClick={logout}
            title={desktopCollapsed ? 'Sign Out' : undefined}
            className="w-full flex items-center gap-gutter-sm px-3 py-2.5 rounded text-light-on-primary-container hover:bg-light-primary-container/60 hover:text-light-on-primary font-label text-label-lg transition-colors duration-120 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
              logout
            </span>
            {!desktopCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-light-surface border-b border-light-outline-variant/60 px-gutter-md lg:px-gutter-lg flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded text-light-on-surface-variant hover:bg-light-surface-container shrink-0"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                menu
              </span>
            </button>

            {backLink ? (
              <button
                type="button"
                onClick={() => navigate(backLink.page, backLink.employeeId)}
                className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>{backLink.label}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setDesktopCollapsed((v) => !v)}
                  aria-label="Collapse sidebar"
                  className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded text-light-on-surface-variant hover:bg-light-surface-container shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    dock_to_right
                  </span>
                </button>
                <nav
                  aria-label="Breadcrumb"
                  className="hidden sm:flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant whitespace-nowrap"
                >
                  <button
                    type="button"
                    onClick={() => navigate('dashboard')}
                    className="hover:text-light-on-surface"
                  >
                    NexusHR
                  </button>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    chevron_right
                  </span>
                  <span className="text-light-on-surface font-medium">{breadcrumbLabel}</span>
                </nav>
              </>
            )}
          </div>

          <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
            {showGlobalSearch && (
              <div ref={searchRef} className="relative hidden md:flex items-center w-64 lg:w-80">
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Search employees, IDs, departments..."
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-low pl-9 pr-3 py-1.5 font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:bg-light-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
                />
                {searchFocused && searchQuery.trim().length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 bg-light-surface border border-light-outline-variant/60 rounded-md shadow-lg py-1 z-30">
                    {searchResults.length === 0 ? (
                      <p className="px-3 py-2 font-body text-body-sm text-light-on-surface-variant">
                        No matching team members
                      </p>
                    ) : (
                      searchResults.map((emp) => (
                        <button
                          key={emp.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setSearchFocused(false);
                            navigate('employee-profile', emp.id);
                          }}
                          className="w-full px-3 py-2 flex items-center gap-2.5 text-left hover:bg-light-surface-container-low transition-colors"
                        >
                          <Avatar src={emp.avatar} name={emp.name} className="w-7 h-7" />
                          <div className="min-w-0 flex-1">
                            <p className="font-title text-title-sm text-light-on-surface truncate">
                              {emp.name}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                              {emp.id} · {emp.dept}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {headerRight}

            {showNotifications && (
              <div ref={notifRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((v) => !v);
                    setProfileOpen(false);
                  }}
                  aria-label="Notifications"
                  className="relative inline-flex items-center justify-center w-9 h-9 rounded text-light-on-surface-variant hover:bg-light-surface-container"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-light-error" />
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-light-surface border border-light-outline-variant/60 rounded-md shadow-lg p-gutter-md z-30">
                    <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant/40">
                      <span className="font-title text-title-sm text-light-on-surface">
                        Notifications ({unreadCount})
                      </span>
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="font-label text-label-sm text-light-secondary hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <ul className="divide-y divide-light-outline-variant/40 mt-1 max-h-64 overflow-y-auto">
                      {notifications.slice(0, 4).map((n) => (
                        <li key={n.id} className="py-2">
                          <p
                            className={`font-body text-body-sm ${
                              n.read
                                ? 'text-light-on-surface-variant'
                                : 'text-light-on-surface font-medium'
                            }`}
                          >
                            {n.text}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {n.time}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {showProfileDropdown && (
              <div ref={profileRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((v) => !v);
                    setNotifOpen(false);
                  }}
                  className="flex items-center gap-gutter-sm p-1 rounded hover:bg-light-surface-container transition-colors duration-120"
                >
                  <Avatar src={activeUser.avatar} name={activeUser.name} className="w-8 h-8" />
                  <div className="hidden sm:block text-left">
                    <p className="font-title text-title-sm text-light-on-surface leading-tight whitespace-nowrap">
                      {activeUser.name}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-tight whitespace-nowrap">
                      {activeUser.role}
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-light-surface border border-light-outline-variant/60 rounded-md shadow-lg p-gutter-sm z-30">
                    <div className="px-3 py-2 border-b border-light-outline-variant/40">
                      <p className="font-label text-label-sm text-light-on-surface-variant">
                        SWITCH ROLE VIEW
                      </p>
                      <div className="flex gap-1 mt-1.5">
                        {(['Admin', 'HR Manager', 'Employee'] as UserRole[]).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => {
                              setRole(r);
                              setProfileOpen(false);
                            }}
                            className={`px-2 py-1 rounded text-label-sm whitespace-nowrap transition-colors ${
                              role === r
                                ? 'bg-light-secondary-container text-light-on-secondary-container font-semibold'
                                : 'bg-light-surface-container hover:bg-light-secondary-container text-light-on-surface'
                            }`}
                          >
                            {r === 'HR Manager' ? 'HR' : r}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(
                          'employee-profile',
                          role === 'Employee' ? 'EMP-1041' : 'EMP-1001'
                        );
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low mt-1 text-left"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        person
                      </span>
                      <span>My Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('settings');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low text-left"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        settings
                      </span>
                      <span>Account Settings</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded font-body text-body-md text-light-error hover:bg-light-error-container/40 text-left"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        logout
                      </span>
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
