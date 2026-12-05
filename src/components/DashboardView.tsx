import React from 'react';
import {
  Clock,
  Coins,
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

  const docs = clients.flatMap((client) => client.documents.map((doc) => ({ ...doc, clientName: client.companyName })));
  const daysUntil = (date: string) => {
    const expiry = new Date(date + 'T00:00:00');
    if (Number.isNaN(expiry.getTime())) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((expiry.getTime() - today.getTime()) / 86400000);
  };
  const expiringDocs = docs.map((doc) => ({ ...doc, days: daysUntil(doc.expiryDate) })).filter((doc) => doc.days !== null && doc.days >= 0 && doc.days <= 60).sort((a, b) => a.days! - b.days!);
  const monthTotals = Array.from({ length: 6 }, (_, index) => {
    const month = new Date();
    month.setDate(1);
    month.setMonth(month.getMonth() - 5 + index);
    const total = invoices.filter((invoice) => {
      const date = new Date(invoice.issueDate);
      return !Number.isNaN(date.getTime()) && date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
    }).reduce((sum, invoice) => sum + invoice.total, 0);
    return { key: month.toISOString(), label: month.toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', { month: 'short' }), total };
  });
  const maxMonth = Math.max(1, ...monthTotals.map((month) => month.total));
  const activeClients = clients.filter((client) => client.status === 'Active').length;

  const formatSAR = (val: number) =>
    `${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR`;

  const metrics: {
    label: string;
    value: number | string;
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
    {
      label: t.receivable,
      value: formatSAR(receivableTotal),
      icon: <Coins size={24} className="text-slate-400" />,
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
    <div className="dashboard-refresh page-enter space-y-6">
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
      <section className="dashboard-hero relative flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] p-6 md:flex-row md:items-center md:px-8 md:py-7">
        <div className="space-y-3">
          <div className="text-[11px] font-bold tracking-[0.18em] text-[#1b2566] dark:text-blue-200 uppercase">
            {t.heroEyebrow}
          </div>
          <h2 className="text-[24px] font-extrabold leading-tight sm:text-[27px]">
            {t.heroTitle}
          </h2>
          <p className="max-w-xl text-[14px] text-slate-600 dark:text-slate-300">{t.heroSubtitle}</p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-[12.5px] font-semibold">
            <span className="rounded-full border border-slate-200 bg-white/60 dark:border-white/15 dark:bg-white/10 px-3 py-1">
              {t.welcome}
            </span>
            <span className="rounded-full border border-slate-200 bg-white/60 dark:border-white/15 dark:bg-white/10 px-3 py-1">
              {t.collected}: {formatSAR(collectedTotal)}
            </span>
            <span className="rounded-full border border-[#dc1e2a]/40 bg-red-50 px-3 py-1 text-[#b31420] dark:bg-red-950/40 dark:text-rose-200">
              {t.receivable}: {formatSAR(receivableTotal)}
            </span>
            <span className="rounded-full border border-slate-200 bg-white/60 dark:border-white/15 dark:bg-white/10 px-3 py-1">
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
            {new Date().toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-5">
          {metrics.map((m) => (
            <button key={m.label} onClick={() => onNavigate(m.target)}
              className="crm-card dashboard-metric group rounded-[16px] p-5 text-start"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-medium" style={{ color: 'var(--text-muted)' }}>{m.label}</div>
                  <div className="mt-2 text-[24px] font-extrabold leading-none" style={{ color: 'var(--text-primary)' }}>{m.value}</div>
                  <div className="mt-3 h-0.5 w-7 rounded-full bg-[#dc1e2a]" />
                </div>
                <span className="dashboard-metric-icon">{m.icon}</span>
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

      {/* Current client status and invoice issue totals */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-[1fr_1.3fr_1fr_1fr]">
        <div className="crm-card rounded-[14px] p-5">
          <h3 className="text-[16px] font-bold">{lang === 'ar' ? 'نظرة عامة على العملاء' : 'Clients Overview'}</h3>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{lang === 'ar' ? 'العملاء النشطون' : 'Active clients'}</p>
          <div className="mt-5 flex items-center gap-5">
            <div className="dashboard-donut" style={{ background: `conic-gradient(#1b2566 ${clients.length ? activeClients / clients.length * 100 : 0}%, #e2e8f0 0)` }}>
              <div><strong>{clients.length}</strong><span>{lang === 'ar' ? 'عملاء' : 'Clients'}</span></div>
            </div>
            <div className="space-y-2 text-sm">
              <div><span className="me-2 inline-block h-2.5 w-2.5 rounded-sm bg-[#1b2566]" />{lang === 'ar' ? 'نشط' : 'Active'}: {activeClients}</div>
              <div><span className="me-2 inline-block h-2.5 w-2.5 rounded-sm bg-slate-300" />{lang === 'ar' ? 'آخر' : 'Other'}: {clients.length - activeClients}</div>
            </div>
          </div>
        </div>
        <div className="crm-card rounded-[14px] p-5">
          <h3 className="text-[16px] font-bold">{lang === 'ar' ? 'الفواتير الشهرية' : 'Invoice Trend'}</h3>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{lang === 'ar' ? 'إجمالي الفواتير حسب تاريخ الإصدار' : 'Invoiced totals by issue month (SAR)'}</p>
          <div className="dashboard-chart mt-5" role="img" aria-label={monthTotals.map((m) => `${m.label}: ${formatSAR(m.total)}`).join(', ')}>
            {monthTotals.map((m) => <div className="dashboard-chart-column" key={m.key}>
              <span className="dashboard-chart-value">{m.total ? m.total.toLocaleString('en-US') : '0'}</span>
              <div className="dashboard-chart-track"><div className="dashboard-chart-bar" style={{ height: `${m.total ? Math.max(4, m.total / maxMonth * 100) : 0}%` }} /></div>
              <span className="dashboard-chart-label">{m.label}</span>
            </div>)}
          </div>
          <p className="mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>{lang === 'ar' ? 'المحصّل الحالي' : 'Current amount collected'}: {formatSAR(collectedTotal)}</p>
        </div>
      {/* Task and expiry cards share the same responsive overview grid. */}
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


          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="dashboard-donut" style={{ background: tasks.length ? `conic-gradient(#dc1e2a ${tasks.filter((task) => task.status !== 'Completed' && task.status !== 'Cancelled' && daysUntil(task.dueDate) !== null && daysUntil(task.dueDate)! < 0).length / tasks.length * 100}%, #1b2566 0 ${(tasks.filter((task) => task.status !== 'Completed' && task.status !== 'Cancelled').length / tasks.length) * 100}%, #cbd5e1 0)` : '#e2e8f0' }}>
              <div><strong>{tasks.length}</strong><span>{lang === 'ar' ? 'مهام' : 'Tasks'}</span></div>
            </div>
            <div className="space-y-2 text-xs">
              {[
                { label: lang === 'ar' ? 'متأخرة' : 'Overdue', color: '#dc1e2a', count: tasks.filter((task) => task.status !== 'Completed' && task.status !== 'Cancelled' && daysUntil(task.dueDate) !== null && daysUntil(task.dueDate)! < 0).length },
                { label: lang === 'ar' ? 'قيد التنفيذ' : 'Open', color: '#1b2566', count: tasks.filter((task) => task.status !== 'Completed' && task.status !== 'Cancelled' && (daysUntil(task.dueDate) === null || daysUntil(task.dueDate)! >= 0)).length },
                { label: lang === 'ar' ? 'مكتملة أو ملغاة' : 'Completed / cancelled', color: '#cbd5e1', count: tasks.filter((task) => task.status === 'Completed' || task.status === 'Cancelled').length },
              ].map((item) => <div key={item.label} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: item.color }} /><span>{item.label}</span><strong>{item.count}</strong></div>)}
            </div>
          </div>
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
              { label: t.expiredDocs, count: docs.filter((doc) => { const days = daysUntil(doc.expiryDate); return days !== null && days < 0; }).length },
              { label: t.expiring60, count: expiringDocs.length },
              { label: t.expiring7, count: expiringDocs.filter((doc) => doc.days! <= 7).length },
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

          {expiringDocs.length === 0 ? (
            <div className="py-6 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>{t.noRecords}</div>
          ) : (
            <div className="space-y-2">
              {expiringDocs.slice(0, 5).map((doc) => (
                <div key={doc.id} className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-[13px]" style={{ borderColor: 'var(--border-warm)' }}>
                  <div><div className="font-semibold">{doc.title}</div><div className="text-xs" style={{ color: 'var(--text-muted)' }}>{doc.clientName} · {doc.expiryDate}</div></div>
                  <span className="shrink-0 text-amber-600">{doc.days} {lang === 'ar' ? 'يوم' : 'days'}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
