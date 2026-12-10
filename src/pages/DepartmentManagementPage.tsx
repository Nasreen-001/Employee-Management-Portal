import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useHr } from '../context/HrContext';
import type { Department } from '../types/hr';

export function DepartmentManagementPage() {
  const { departments, upsertDepartment } = useHr();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [deptName, setDeptName] = useState('');
  const [deptHead, setDeptHead] = useState('Priya Nair');
  const [deptDescription, setDeptDescription] = useState('');

  const openModal = (dept?: Department) => {
    if (dept) {
      setEditingDept(dept);
      setDeptName(dept.name);
      setDeptHead(dept.headName);
      setDeptDescription(dept.description);
    } else {
      setEditingDept(null);
      setDeptName('');
      setDeptHead('Priya Nair');
      setDeptDescription('');
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptName.trim()) return;
    upsertDepartment({
      id: editingDept?.id,
      name: deptName.trim(),
      headName: deptHead,
      description: deptDescription.trim() || undefined,
    });
    setModalOpen(false);
  };

  return (
    <AppShell
      breadcrumbLabel="Department Management"
      activeNav="departments"
      headerRight={
        <button
          type="button"
          onClick={() => openModal()}
          className="shrink-0 whitespace-nowrap inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add_business
          </span>
          <span>Add Department</span>
        </button>
      }
    >
      <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Departments</h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
            Manage organizational units, headcount allocation, and department head assignments.
          </p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
          {departments.map((dept) => (
            <article
              key={dept.id}
              className="bg-light-surface border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-title text-title-lg text-light-on-surface">{dept.name}</h2>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-label text-label-sm tabular-nums whitespace-nowrap ${dept.badgeClass}`}
                  >
                    {dept.staffCount} Staff
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                  {dept.description}
                </p>
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-light-outline-variant/40">
                  <Avatar src={dept.headAvatar} name={dept.headName} className="w-8 h-8" />
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      Department Head
                    </p>
                    <p className="font-title text-title-sm text-light-on-surface">
                      {dept.headName}
                    </p>
                  </div>
                </div>
              </div>
              <footer className="flex justify-end">
                <button
                  type="button"
                  onClick={() => openModal(dept)}
                  className="px-3 py-1.5 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap"
                >
                  Edit Department
                </button>
              </footer>
            </article>
          ))}
        </section>
      </main>

      {/* Add / Edit Department Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSave}
            className="bg-light-surface rounded-lg border border-light-outline-variant/60 shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md"
          >
            <h2 className="font-title text-title-lg text-light-on-surface">
              {editingDept ? 'Edit Department' : 'Add Department'}
            </h2>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Department Name
              </span>
              <input
                type="text"
                value={deptName}
                onChange={(e) => setDeptName(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Department Head
              </span>
              <select
                value={deptHead}
                onChange={(e) => setDeptHead(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface"
              >
                <option>Priya Nair</option>
                <option>Marcus Vance</option>
                <option>David Chen</option>
                <option>Liam O&apos;Connor</option>
                <option>Elena Rostova</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Description</span>
              <textarea
                rows={2}
                value={deptDescription}
                onChange={(e) => setDeptDescription(e.target.value)}
                placeholder="Core responsibilities and operational scope..."
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md text-light-on-surface"
              />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded border border-light-outline-variant font-label text-label-md text-light-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md"
              >
                Save Department
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
