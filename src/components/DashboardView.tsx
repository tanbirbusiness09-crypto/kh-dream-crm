import React from 'react';
import {
  ArrowUpRight,
  Clock,
  FileSignature,
  FileSpreadsheet,
  Plus,
  Receipt,
  Users,
} from 'lucide-react';
import { Agreement, Client, ClientTask, Invoice, Language, PageId, Quotation } from '../types/crm';
import { translations } from '../data/translations';

interface DashboardViewProps {
  lang: Language;
  clients: Client[];
  agreements: Agreement[];
  quotations: Quotation[];
  invoices: Invoice[];
  tasks: ClientTask[];
  onNavigate: (page: PageId) => void;
  onOpenAddModal: (type: 'client' | 'agreement' | 'invoice' | 'task') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  lang,
  clients,
  agreements,
  quotations,
  invoices,
  tasks,
  onNavigate,
  onOpenAddModal,
}) => {
  const t = translations[lang];

  const collectedTotal = invoices.reduce((sum, i) => sum + i.paid, 0);
  const receivableTotal = invoices.reduce((sum, i) => sum + Math.max(0, i.total - i.paid), 0);

  const overdueInvoices = invoices.filter((i) => i.status === 'Overdue');
  const activeTasksCount = tasks.filter((tk) => tk.status !== 'Completed' && tk.status !== 'Cancelled').length;

  const formatSAR = (val: number) =>
    `${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR`;

  const metrics: {
    label: string;
    value: number;
    icon: React.ReactNode;
    target: PageId;
  }[] = [
    {
      label: t.totalClients,
      value: clients.length,
      icon: <Users size={18} className="text-[#1b2566] dark:text-blue-300" />,
      target: 'client-list',
    },
    {
      label: t.totalAgreements,
      value: agreements.length,
      icon: <FileSignature size={18} className="text-[#1b2566] dark:text-blue-300" />,
      target: 'agreements',
    },
    {
      label: t.totalQuotations,
      value: quotations.length,
      icon: <FileSpreadsheet size={18} className="text-[#1b2566] dark:text-blue-300" />,
      target: 'quotations',
    },
    {
      label: t.totalInvoices,
      value: invoices.length,
      icon: <Receipt size={18} className="text-[#dc1e2a]" />,
      target: 'invoices',
    },
  ];

  const quickActions: {
    label: string;
    type: 'client' | 'agreement' | 'invoice' | 'task';
  }[] = [
    { label: t.addClient, type: 'client' },
    { label: t.addAgreement, type: 'agreement' },
    { label: t.addInvoice, type: 'invoice' },
    { label: t.addTask, type: 'task' },
  ];

  return (
    <div className="page-enter space-y-6">
      {/* Status Notice Pill */}
      <div
        className="inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] shadow-xs"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-warm)',
        }}
      >
        <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-primary)' }}>
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {t.privateWorkspace}
        </span>
        <span style={{ color: 'var(--text-muted)' }}>{t.privateWorkspaceDesc}</span>
      </div>

      {/* Page Title */}
      <div>
        <h1 className="text-[26px] font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {t.dashboard}
        </h1>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="h-1 w-8 rounded-full bg-[#1b2566]" />
          <span className="h-1 w-3 rounded-full bg-[#dc1e2a]" />
        </div>
      </div>

      {/* Hero / Welcome Banner */}
      <section className="hero-surface brand-pattern relative flex flex-col justify-between gap-6 rounded-[20px] p-6 text-white md:flex-row md:items-center md:px-8 md:py-7">
        <div className="space-y-3">
          <div className="text-[11px] font-bold tracking-[0.18em] text-rose-300 uppercase">
            {t.heroEyebrow}
          </div>
          <h2 className="text-[24px] font-extrabold leading-tight sm:text-[27px]">
            {t.heroTitle}
          </h2>
          <p className="max-w-xl text-[14px] text-slate-200">{t.heroSubtitle}</p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-[12.5px] font-semibold">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
              {t.welcome}
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
              {t.collected}: {formatSAR(collectedTotal)}
            </span>
            <span className="rounded-full border border-[#dc1e2a]/60 bg-[#dc1e2a]/25 px-3 py-1 text-rose-200">
              {t.receivable}: {formatSAR(receivableTotal)}
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
              {t.activeTasks}: {activeTasksCount}
            </span>
          </div>
        </div>

        <button
          onClick={() => onOpenAddModal('client')}
          className="brand-cta inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-[11px] px-5 py-2.5 text-[13.5px] md:self-center"
        >
          <Plus size={16} strokeWidth={2.5} />
          <span>{t.addClient}</span>
        </button>
      </section>

      {/* Office Overview */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-bold" style={{ color: 'var(--text-primary)' }}>
            {t.officeOverview}
          </h3>
          <span className="text-[13px] font-medium" style={{ color: 'var(--text-muted)' }}>
            5 Dec 2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((m) => (
            <button
              key={m.label}
              onClick={() => onNavigate(m.target)}
              className="crm-card group flex h-[164px] flex-col justify-between rounded-[16px] p-5 text-start hover:-translate-y-0.5"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border"
                style={{
                  backgroundColor: 'var(--bg-card-subtle)',
                  borderColor: 'var(--border-warm)',
                }}
              >
                {m.icon}
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <div
                    className="text-[30px] font-extrabold leading-none"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {m.value}
                  </div>
                  <div
                    className="mt-1.5 text-[13.5px] font-semibold"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {m.label}
                  </div>
                </div>
                <ArrowUpRight
                  size={17}
                  className="text-[#dc1e2a] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((qa) => (
            <button
              key={qa.type}
              onClick={() => onOpenAddModal(qa.type)}
              className="crm-card flex items-center justify-between rounded-[13px] px-4 py-3 text-[13.5px] font-bold hover:-translate-y-0.5"
              style={{ color: 'var(--text-primary)' }}
            >
              <span>{qa.label}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1b2566]/10 text-[#1b2566] dark:bg-blue-500/20 dark:text-blue-300">
                <Plus size={15} strokeWidth={2.5} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Middle 2-Column Grid */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="crm-card flex flex-col justify-between rounded-[14px] p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-bold" style={{ color: 'var(--text-primary)' }}>
                {t.taskDistribution}
              </h3>
              <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                {t.taskDistSubtitle}
              </p>
            </div>
            <button
              onClick={() => onNavigate('client-tasks')}
              className="rounded-lg border px-3 py-1 text-[12px] font-semibold transition-colors hover:border-[#1b2566]/50"
              style={{
                backgroundColor: 'var(--bg-card-subtle)',
                borderColor: 'var(--border-warm)',
                color: 'var(--text-primary)',
              }}
            >
              {t.viewTasks}
            </button>
          </div>

          {tasks.length === 0 ? (
            <div
              className="flex min-h-[150px] items-center justify-center text-[13.5px]"
              style={{ color: 'var(--text-muted)' }}
            >
              {t.noTasksYet}
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {(['New', 'In Progress', 'Waiting', 'Completed'] as const).map((status) => {
                const count = tasks.filter((tk) => tk.status === status).length;
                const pct = Math.round((count / tasks.length) * 100);
                return (
                  <div key={status} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{status}</span>
                      <span>
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--bg-card-subtle)' }}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1b2566] to-[#dc1e2a]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="crm-card rounded-[14px] p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-bold" style={{ color: 'var(--text-primary)' }}>
                {t.expiryOverview}
              </h3>
              <p className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                {t.expirySubtitle}
              </p>
            </div>
            <button
              onClick={() => onNavigate('client-dossier')}
              className="rounded-lg border px-3 py-1 text-[12px] font-semibold transition-colors hover:border-[#1b2566]/50"
              style={{
                backgroundColor: 'var(--bg-card-subtle)',
                borderColor: 'var(--border-warm)',
                color: 'var(--text-primary)',
              }}
            >
              {t.viewDocuments}
            </button>
          </div>

          <div className="space-y-2.5">
            {[
              { label: t.expiredDocs, count: 0 },
              { label: t.expiring60, count: 0 },
              { label: t.expiring7, count: 0 },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-[10px] border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--bg-card-subtle)',
                  borderColor: 'var(--border-warm)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-warm)',
                    }}
                  >
                    <Clock size={15} className="text-[#1b2566] dark:text-blue-300" />
                  </span>
                  <span className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {row.label}
                  </span>
                </div>
                <span className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>
                  {row.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom 3-Column Grid */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="crm-card crm-card-navy rounded-[14px] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[15.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
              {t.topImportantTasks}
            </h3>
            <button
              onClick={() => onNavigate('client-tasks')}
              className="rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold hover:border-[#1b2566]/50"
              style={{
                backgroundColor: 'var(--bg-card-subtle)',
                borderColor: 'var(--border-warm)',
              }}
            >
              {t.viewAll}
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="py-6 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
              {t.noRecords}
            </div>
          ) : (
            <div className="space-y-2.5">
              {tasks.slice(0, 5).map((tk) => (
                <div
                  key={tk.id}
                  className="flex items-center justify-between rounded-xl border px-3 py-2 text-[13px]"
                  style={{ borderColor: 'var(--border-warm)' }}
                >
                  <div>
                    <div className="font-semibold">{tk.title}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {tk.clientName} · {tk.dueDate}
                    </div>
                  </div>
                  <span className="rounded-md bg-[#1b2566]/10 px-2 py-0.5 text-[11px] font-bold text-[#1b2566] dark:bg-blue-500/20 dark:text-blue-300">
                    {tk.priority}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="crm-card crm-card-red rounded-[14px] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[15.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
              {t.topOverdueInvoices}
            </h3>
            <button
              onClick={() => onNavigate('invoices')}
              className="rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold hover:border-[#dc1e2a]/50"
              style={{
                backgroundColor: 'var(--bg-card-subtle)',
                borderColor: 'var(--border-warm)',
              }}
            >
              {t.viewAll}
            </button>
          </div>

          {overdueInvoices.length === 0 ? (
            <div className="py-6 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
              {t.noRecords}
            </div>
          ) : (
            <div className="space-y-2.5">
              {overdueInvoices.slice(0, 5).map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
                  style={{
                    backgroundColor: 'var(--bg-card-subtle)',
                    borderColor: 'var(--border-warm)',
                  }}
                >
                  <div>
                    <div className="text-[13.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
                      {inv.invoiceNo}
                    </div>
                    <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      {inv.clientName} · {inv.dueDate}
                    </div>
                  </div>
                  <div className="text-[13.5px] font-extrabold text-[#dc1e2a]">
                    {formatSAR(inv.total - inv.paid)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="crm-card crm-card-amber rounded-[14px] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[15.5px] font-bold" style={{ color: 'var(--text-primary)' }}>
              {t.topExpiringDocs}
            </h3>
            <button
              onClick={() => onNavigate('client-dossier')}
              className="rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold hover:border-amber-500/50"
              style={{
                backgroundColor: 'var(--bg-card-subtle)',
                borderColor: 'var(--border-warm)',
              }}
            >
              {t.viewAll}
            </button>
          </div>

          <div className="py-6 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
            {t.noRecords}
          </div>
        </div>
      </section>
    </div>
  );
};
