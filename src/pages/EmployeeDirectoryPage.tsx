import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useHr } from '../context/HrContext';
import type { Employee } from '../types/hr';

const PAGE_SIZE = 6;

export function EmployeeDirectoryPage() {
  const { employees, navigate, deleteEmployee } = useHr();

  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Employee | null>(null);

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter(
      (e) =>
        (!q ||
          e.name.toLowerCase().includes(q) ||
          e.id.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q)) &&
        (!deptFilter || e.dept === deptFilter) &&
        (!roleFilter || e.role.includes(roleFilter)) &&
        (!statusFilter || e.status === statusFilter)
    );
  }, [employees, search, deptFilter, roleFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEmployees = filteredEmployees.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const resetFilters = () => {
    setSearch('');
    setDeptFilter('');
    setRoleFilter('');
    setStatusFilter('');
    setCurrentPage(1);
  };

  const confirmDelete = () => {
    if (pendingDelete) {
      deleteEmployee(pendingDelete.id);
      setPendingDelete(null);
    }
  };

  const getBadgeClass = (status: Employee['status']) => {
    if (status === 'Active') return 'bg-success-container text-on-success-container';
    if (status === 'On Leave') return 'bg-warning-container text-on-warning-container';
    if (status === 'Terminated') return 'bg-light-error-container text-light-on-error-container';
    return 'bg-info-container text-on-info-container';
  };

  return (
    <AppShell breadcrumbLabel="Employee Directory" activeNav="employees">
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Employee Directory
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5 tabular-nums">
              Showing {paginatedEmployees.length} of {(1248 + (employees.length - 6)).toLocaleString()}{' '}
              active enterprise team members.
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <div className="bg-light-surface border border-light-outline-variant rounded p-0.5 flex items-center">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-2.5 py-1.5 rounded font-label text-label-sm flex items-center gap-1 whitespace-nowrap transition-colors ${
                  viewMode === 'table'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  table_rows
                </span>
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`px-2.5 py-1.5 rounded font-label text-label-sm flex items-center gap-1 whitespace-nowrap transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  grid_view
                </span>
                <span>Cards</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('add-employee')}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person_add
              </span>
              <span>Add Employee</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <section className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name, email, or ID..."
              className="w-full rounded border border-light-outline-variant bg-light-surface pl-9 pr-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
            />
          </div>
          <select
            aria-label="Filter by department"
            value={deptFilter}
            onChange={(e) => {
              setDeptFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          >
            <option value="">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Product">Product</option>
            <option value="Design">Design</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Human Resources">Human Resources</option>
          </select>
          <select
            aria-label="Filter by designation"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          >
            <option value="">All Designations</option>
            <option value="Architect">Cloud Architect</option>
            <option value="Engineer">Systems / DevOps Engineer</option>
            <option value="Manager">Product Manager</option>
            <option value="Designer">UX Designer</option>
            <option value="VP">VP / Director</option>
          </select>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Probation">Probation</option>
            <option value="Contract">Contract</option>
          </select>
        </section>

        {/* Empty State */}
        {filteredEmployees.length === 0 ? (
          <section className="bg-light-surface border border-light-outline-variant/60 rounded-md shadow-sm py-12 px-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[40px] text-light-on-surface-variant"
              aria-hidden="true"
            >
              person_search
            </span>
            <p className="font-title text-title-lg text-light-on-surface">
              No matching employees found
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Try adjusting your search query or clearing active department filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 px-gutter-md py-gutter-sm rounded bg-light-surface border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low"
            >
              Clear Filters
            </button>
          </section>
        ) : viewMode === 'table' ? (
          /* Table View */
          <section className="bg-light-surface border border-light-outline-variant/60 rounded-md shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
                  <tr>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Employee
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      ID
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Department
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Designation
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Joined
                    </th>
                    <th scope="col" className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/40">
                  {paginatedEmployees.map((emp) => (
                    <tr
                      key={emp.id}
                      className="hover:bg-light-surface-container-low/60 transition-colors duration-120"
                    >
                      <td className="px-gutter-md py-3">
                        <button
                          type="button"
                          onClick={() => navigate('employee-profile', emp.id)}
                          className="flex items-center gap-gutter-sm group text-left"
                        >
                          <Avatar src={emp.avatar} name={emp.name} className="w-9 h-9" />
                          <div>
                            <p className="font-title text-title-sm text-light-on-surface group-hover:text-light-secondary">
                              {emp.name}
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {emp.email}
                            </p>
                          </div>
                        </button>
                      </td>
                      <td className="px-gutter-md py-3 font-mono text-mono-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                        {emp.id}
                      </td>
                      <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface whitespace-nowrap">
                        {emp.dept}
                      </td>
                      <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface-variant">
                        {emp.role}
                      </td>
                      <td className="px-gutter-md py-3 font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                        {emp.joined}
                      </td>
                      <td className="px-gutter-md py-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${getBadgeClass(
                            emp.status
                          )}`}
                        >
                          {emp.status}
                        </span>
                      </td>
                      <td className="px-gutter-md py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => navigate('employee-profile', emp.id)}
                            aria-label={`View ${emp.name}`}
                            className="p-1.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface"
                          >
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              visibility
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate('edit-employee', emp.id)}
                            aria-label={`Edit ${emp.name}`}
                            className="p-1.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface"
                          >
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              edit
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDelete(emp)}
                            aria-label={`Delete ${emp.name}`}
                            className="p-1.5 rounded text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container"
                          >
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <footer className="px-gutter-md py-3 border-t border-light-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm bg-light-surface-container-low/50">
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Page {safePage} of {totalPages} ({filteredEmployees.length} results shown)
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface font-label text-label-sm text-light-on-surface disabled:bg-light-surface-container disabled:text-light-on-surface-variant disabled:cursor-not-allowed hover:bg-light-surface-container-low"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-2.5 py-1 rounded font-label text-label-sm tabular-nums ${
                      safePage === pageNum
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface font-label text-label-sm text-light-on-surface disabled:bg-light-surface-container disabled:text-light-on-surface-variant disabled:cursor-not-allowed hover:bg-light-surface-container-low"
                >
                  Next
                </button>
              </div>
            </footer>
          </section>
        ) : (
          /* Card Grid View */
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
            {paginatedEmployees.map((emp) => (
              <article
                key={emp.id}
                className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
              >
                <div>
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <Avatar src={emp.avatar} name={emp.name} className="w-12 h-12" />
                      <div>
                        <h3 className="font-title text-title-lg text-light-on-surface">{emp.name}</h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {emp.role}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${getBadgeClass(
                        emp.status
                      )}`}
                    >
                      {emp.status}
                    </span>
                  </header>
                  <div className="grid grid-cols-2 gap-2 text-body-sm border-t border-light-outline-variant/40 pt-3 mt-4">
                    <div>
                      <span className="text-light-on-surface-variant block">ID</span>
                      <span className="font-mono text-mono-sm text-light-on-surface">{emp.id}</span>
                    </div>
                    <div>
                      <span className="text-light-on-surface-variant block">Department</span>
                      <span className="text-light-on-surface">{emp.dept}</span>
                    </div>
                  </div>
                </div>
                <footer className="flex items-center justify-end gap-2 pt-2 border-t border-light-outline-variant/40">
                  <button
                    type="button"
                    onClick={() => navigate('employee-profile', emp.id)}
                    className="px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap"
                  >
                    View Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('edit-employee', emp.id)}
                    className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container whitespace-nowrap"
                  >
                    Edit
                  </button>
                </footer>
              </article>
            ))}
          </section>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="bg-light-surface rounded-lg border border-light-outline-variant/60 shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-sm">
              <span className="w-10 h-10 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  warning
                </span>
              </span>
              <div>
                <h2 id="delete-modal-title" className="font-title text-title-lg text-light-on-surface">
                  Delete Employee Record
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Are you sure you want to remove {pendingDelete.name} ({pendingDelete.id}) from the
                  active directory? This action archives their record.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-gutter-md py-gutter-sm rounded bg-light-error text-light-on-error font-label text-label-lg hover:opacity-90"
              >
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
