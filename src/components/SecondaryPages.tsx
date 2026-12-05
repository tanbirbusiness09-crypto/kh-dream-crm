import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  FileSignature,
  FolderOpen,
  Lock,
  Plus,
  Receipt,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Agreement, Client, ClientTask, Invoice, PageId } from '../types/crm';

interface SecondaryPagesProps {
  activePage: Exclude<PageId, 'dashboard'>;
  clients: Client[];
  agreements: Agreement[];
  invoices: Invoice[];
  tasks: ClientTask[];
  onOpenAddModal: (type: 'client' | 'agreement' | 'invoice' | 'task') => void;
  onMarkInvoicePaid: (id: string) => void;
  onToggleTaskStatus: (id: string) => void;
}

export const SecondaryPages: React.FC<SecondaryPagesProps> = ({
  activePage,
  clients,
  agreements,
  invoices,
  tasks,
  onOpenAddModal,
  onMarkInvoicePaid,
  onToggleTaskStatus,
}) => {
  const [filter, setFilter] = useState('');

  if (activePage === 'client-list') {
    const filtered = clients.filter(
      (c) =>
        c.companyName.toLowerCase().includes(filter.toLowerCase()) ||
        c.name.toLowerCase().includes(filter.toLowerCase()) ||
        c.crNumber.includes(filter)
    );
    return (
      <div className="page-enter space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] font-bold">Client List</h1>
            <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
              Active corporate & individual profiles in KH Dream workspace
            </p>
          </div>
          <button
            onClick={() => onOpenAddModal('client')}
            className="gold-cta inline-flex items-center gap-2 rounded-[11px] px-4 py-2 text-[13px]"
          >
            <Plus size={15} /> Add Client
          </button>
        </div>

        <div className="crm-card rounded-[16px] p-5">
          <div className="mb-4 flex items-center gap-2 rounded-xl border px-3 py-2" style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}>
            <Search size={15} className="text-[#c59b38]" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter by company, contact, or CR number..."
              className="w-full bg-transparent text-[13.5px] outline-none"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-[13.5px]">
              <thead>
                <tr className="border-b text-start text-[11.5px] uppercase" style={{ borderColor: 'var(--border-warm)', color: 'var(--text-muted)' }}>
                  <th className="py-2.5 pe-4 text-start">Company</th>
                  <th className="py-2.5 pe-4 text-start">Primary Contact</th>
                  <th className="py-2.5 pe-4 text-start">CR Number</th>
                  <th className="py-2.5 pe-4 text-start">City</th>
                  <th className="py-2.5 pe-4 text-start">Docs</th>
                  <th className="py-2.5 text-start">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b last:border-0" style={{ borderColor: 'var(--border-warm)' }}>
                    <td className="py-3 pe-4 font-bold">{c.companyName}</td>
                    <td className="py-3 pe-4">
                      <div>{c.name}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{c.phone}</div>
                    </td>
                    <td className="py-3 pe-4 font-mono text-xs">{c.crNumber}</td>
                    <td className="py-3 pe-4">{c.city}</td>
                    <td className="py-3 pe-4 font-semibold">{c.documentsCount}</td>
                    <td className="py-3">
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === 'invoices' || activePage === 'invoices-overdue') {
    const list =
      activePage === 'invoices-overdue'
        ? invoices.filter((i) => i.status === 'Overdue')
        : invoices;

    return (
      <div className="page-enter space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] font-bold">
              {activePage === 'invoices-overdue' ? 'Overdue Invoices' : 'Invoices'}
            </h1>
            <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
              Billing, receivables, and payment tracking (SAR)
            </p>
          </div>
          <button
            onClick={() => onOpenAddModal('invoice')}
            className="gold-cta inline-flex items-center gap-2 rounded-[11px] px-4 py-2 text-[13px]"
          >
            <Plus size={15} /> Add Invoice
          </button>
        </div>

        <div className={`crm-card ${activePage === 'invoices-overdue' ? 'crm-card-red' : ''} rounded-[16px] p-5`}>
          {list.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              No invoices found in this view.
            </div>
          ) : (
            <div className="space-y-3">
              {list.map((inv) => (
                <div
                  key={inv.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3"
                  style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
                >
                  <div className="flex items-center gap-3">
                    <Receipt size={18} className="text-[#8e0b13]" />
                    <div>
                      <div className="font-bold">{inv.invoiceNo} — {inv.clientName}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Due: {inv.dueDate}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-extrabold ${inv.status === 'Overdue' ? 'text-red-500' : inv.status === 'Paid' ? 'text-emerald-600' : ''}`}>
                      {inv.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} SAR
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        inv.status === 'Overdue'
                          ? 'bg-red-500/15 text-red-600'
                          : inv.status === 'Paid'
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-amber-500/15 text-amber-600'
                      }`}
                    >
                      {inv.status}
                    </span>
                    {inv.status !== 'Paid' && (
                      <button
                        onClick={() => onMarkInvoicePaid(inv.id)}
                        className="rounded-lg border px-2.5 py-1 text-xs font-semibold hover:border-[#c59b38]"
                        style={{ borderColor: 'var(--border-warm)' }}
                      >
                        Mark Paid
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activePage === 'client-tasks') {
    return (
      <div className="page-enter space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] font-bold">Client Tasks</h1>
            <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
              Track operational workflows and government portal submissions
            </p>
          </div>
          <button
            onClick={() => onOpenAddModal('task')}
            className="gold-cta inline-flex items-center gap-2 rounded-[11px] px-4 py-2 text-[13px]"
          >
            <Plus size={15} /> Add Task
          </button>
        </div>

        <div className="crm-card rounded-[16px] p-5">
          {tasks.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              No tasks yet. Click "Add Task" to create one.
            </div>
          ) : (
            <div className="space-y-2.5">
              {tasks.map((tk) => (
                <div
                  key={tk.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3"
                  style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
                >
                  <div>
                    <div className="font-bold">{tk.title}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {tk.clientName} · Due {tk.dueDate} · Priority: {tk.priority}
                    </div>
                  </div>
                  <button
                    onClick={() => onToggleTaskStatus(tk.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold"
                    style={{ borderColor: 'var(--border-warm)' }}
                  >
                    <CheckCircle2 size={14} className={tk.status === 'Completed' ? 'text-emerald-500' : 'text-[#c59b38]'} />
                    {tk.status}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (activePage === 'agreements') {
    return (
      <div className="page-enter space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] font-bold">Agreements</h1>
            <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
              Signed service contracts and retainer agreements
            </p>
          </div>
          <button
            onClick={() => onOpenAddModal('agreement')}
            className="gold-cta inline-flex items-center gap-2 rounded-[11px] px-4 py-2 text-[13px]"
          >
            <Plus size={15} /> Add Agreement
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {agreements.map((ag) => (
            <div key={ag.id} className="crm-card rounded-[16px] p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <FileSignature size={18} className="text-[#c59b38]" />
                  <div>
                    <div className="font-bold">{ag.title}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {ag.code} · {ag.clientName}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600">
                  {ag.status}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: 'var(--border-warm)' }}>
                <span style={{ color: 'var(--text-muted)' }}>
                  {ag.startDate} → {ag.endDate}
                </span>
                <span className="text-sm font-extrabold">
                  {ag.value.toLocaleString('en-US', { minimumFractionDigits: 2 })} SAR
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const pageMeta: Record<string, { title: string; subtitle: string; icon: React.ReactNode }> = {
    'client-dossier': {
      title: 'Client Dossier',
      subtitle: 'Encrypted document vault for CR, Balady, Chamber of Commerce & GOSI records.',
      icon: <FolderOpen size={22} className="text-[#c59b38]" />,
    },
    quotations: {
      title: 'Quotations',
      subtitle: 'Prepare and send formal SAR price proposals to prospective clients.',
      icon: <Users size={22} className="text-[#c59b38]" />,
    },
    saudization: {
      title: 'Saudization (Nitaqat)',
      subtitle: 'Monitor Nitaqat compliance bands, Qiwa ratios, and employee quotas.',
      icon: <Building2 size={22} className="text-[#c59b38]" />,
    },
    khedma: {
      title: 'Khedma Services',
      subtitle: 'Government relations, MISA licensing, and PRO service catalog.',
      icon: <Lock size={22} className="text-[#c59b38]" />,
    },
    'staff-security': {
      title: 'Staff & Security',
      subtitle: 'AES-256 encrypted workspace access controls, 2FA, and audit logs.',
      icon: <ShieldCheck size={22} className="text-[#c59b38]" />,
    },
  };

  const meta = pageMeta[activePage];

  return (
    <div className="page-enter space-y-5">
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl border"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-warm)' }}
        >
          {meta.icon}
        </div>
        <div>
          <h1 className="text-[24px] font-bold">{meta.title}</h1>
          <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
            {meta.subtitle}
          </p>
        </div>
      </div>

      <div className="crm-card rounded-[16px] p-8 text-center">
        <p className="text-sm font-semibold">Workspace module ready for backend API integration.</p>
        <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
          Connect this view to your PostgreSQL / REST API endpoints to manage live records.
        </p>
      </div>
    </div>
  );
};
