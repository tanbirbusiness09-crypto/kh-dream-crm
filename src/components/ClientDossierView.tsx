import React, { useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  FileText,
  FolderOpen,
  Globe,
  Link2,
  Plus,
  Receipt,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Client, ClientTask, Invoice, SaudiEmployee } from '../types/crm';

interface ClientDossierViewProps {
  clients: Client[];
  selectedClientId: string;
  onSelectClient: (id: string) => void;
  invoices: Invoice[];
  tasks: ClientTask[];
  saudiEmployees: SaudiEmployee[];
  onAddPortal: (clientId: string, platform: Client['portals'][number]['platform'], username: string) => void;
}

type DossierTab =
  | 'profile'
  | 'files'
  | 'portals'
  | 'invoices'
  | 'tasks'
  | 'saudization'
  | 'documents'
  | 'members';

export const ClientDossierView: React.FC<ClientDossierViewProps> = ({
  clients,
  selectedClientId,
  onSelectClient,
  invoices,
  tasks,
  saudiEmployees,
  onAddPortal,
}) => {
  const [activeTab, setActiveTab] = useState<DossierTab>('profile');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [newPlatform, setNewPlatform] = useState<Client['portals'][number]['platform']>('Absher');
  const [newPortalUser, setNewPortalUser] = useState('');

  const client = clients.find((c) => c.id === selectedClientId) ?? clients[0];

  if (!client) {
    return (
      <div className="crm-card rounded-2xl p-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
        No clients available. Add a client first.
      </div>
    );
  }

  const clientInvoices = invoices.filter((i) => i.clientId === client.id || i.clientName === client.companyName);
  const clientTasks = tasks.filter((t) => t.clientId === client.id || t.clientName === client.companyName);
  const clientSaudi = saudiEmployees.filter((s) => s.clientName === client.companyName);
  const dueBalance = clientInvoices.reduce((sum, i) => sum + Math.max(0, i.total - i.paid), 0);

  const copyText = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const tabs: { id: DossierTab; label: string; count?: number }[] = [
    { id: 'profile', label: 'Company Profile' },
    { id: 'files', label: 'Company Files' },
    { id: 'portals', label: 'Government Portals', count: client.portals.length },
    { id: 'invoices', label: 'Invoices', count: clientInvoices.length },
    { id: 'tasks', label: 'Tasks', count: clientTasks.length },
    { id: 'saudization', label: 'Saudization', count: clientSaudi.length },
    { id: 'documents', label: 'Documents & Expiry', count: client.documents.length },
    { id: 'members', label: 'Members', count: client.members.length },
  ];

  return (
    <div className="page-enter space-y-5">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold">Client Dossier</h1>
          <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
            Unified corporate profile, government portal vault, billing & compliance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={client.id}
            onChange={(e) => onSelectClient(e.target.value)}
            className="rounded-xl border px-3.5 py-2 text-[13px] font-semibold outline-none"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-warm)',
            }}
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.clientCode} · {c.companyName}
              </option>
            ))}
          </select>

          <button
            onClick={() => copyText('portal-link', `${window.location.origin}/portal/${client.clientCode}`)}
            className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition-colors hover:border-[#1b2566]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-warm)',
            }}
          >
            {copiedKey === 'portal-link' ? <Check size={15} className="text-emerald-500" /> : <Link2 size={15} className="text-[#dc1e2a]" />}
            <span>{copiedKey === 'portal-link' ? 'Portal Link Copied' : 'Client Portal Link'}</span>
          </button>
        </div>
      </div>

      {/* Client Summary Header */}
      <div className="hero-surface brand-pattern rounded-[18px] p-6 text-white">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-white/15 px-2.5 py-0.5 font-mono text-xs font-bold">
                {client.clientCode}
              </span>
              <span className="rounded-full bg-[#dc1e2a] px-2.5 py-0.5 text-[11px] font-bold">
                {client.clientType}
              </span>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                {client.status}
              </span>
            </div>
            <h2 className="mt-2 text-[22px] font-extrabold">
              {client.companyName}{' '}
              <span className="text-base font-normal text-slate-300">· {client.arabicName}</span>
            </h2>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-200">
              <span>CONTACT: <strong>{client.name}</strong></span>
              <span>MOBILE: <strong>{client.phone}</strong></span>
              <span>CR: <strong>{client.crNumber}</strong></span>
              <span>MISA: <strong>{client.misaNumber}</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: 'Due Balance', value: `${dueBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} SAR` },
              { label: 'Active Tasks', value: clientTasks.length },
              { label: 'Saudi Staff', value: clientSaudi.length },
              { label: 'Documents', value: client.documents.length },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <div className="text-[11px] text-slate-300">{stat.label}</div>
                <div className="mt-0.5 text-sm font-extrabold">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8-Tab Navigation */}
      <div className="flex flex-wrap gap-1.5 border-b pb-2.5" style={{ borderColor: 'var(--border-warm)' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
              activeTab === tab.id
                ? 'bg-[#1b2566] text-white shadow-xs'
                : 'hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-[#dc1e2a]/12 text-[#dc1e2a]'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="crm-card rounded-2xl p-5">
            <h3 className="mb-4 flex items-center gap-2 text-[15.5px] font-bold">
              <Users size={17} className="text-[#dc1e2a]" /> Contact Person
            </h3>
            <div className="space-y-2.5 text-[13px]">
              {[
                { label: 'Full Name', value: client.name },
                { label: 'Email', value: client.email },
                { label: 'Mobile', value: client.phone },
                { label: 'ID / Iqama', value: client.idIqama },
                { label: 'Date of Birth', value: client.dob },
                { label: 'Nationality', value: client.nationality },
                { label: 'Address', value: `${client.address}, ${client.city}` },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl border px-3 py-2"
                  style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                      {row.label}
                    </div>
                    <div className="font-semibold">{row.value}</div>
                  </div>
                  <button
                    onClick={() => copyText(row.label, row.value)}
                    className="rounded-lg p-1.5 hover:bg-black/5"
                    title="Copy"
                  >
                    {copiedKey === row.label ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="crm-card rounded-2xl p-5">
            <h3 className="mb-4 flex items-center gap-2 text-[15.5px] font-bold">
              <Building2 size={17} className="text-[#1b2566] dark:text-blue-300" /> Company Details
            </h3>
            <div className="space-y-2.5 text-[13px]">
              {[
                { label: 'English Name', value: client.companyName },
                { label: 'Arabic Name', value: client.arabicName },
                { label: 'Client ID', value: client.clientCode },
                { label: 'CR Number', value: client.crNumber },
                { label: 'MISA Licence Number', value: client.misaNumber },
                { label: 'Licence Type', value: client.licenceType },
                { label: 'Main Activity', value: client.commercialActivity },
                { label: 'Short Address', value: client.shortAddress },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl border px-3 py-2"
                  style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                      {row.label}
                    </div>
                    <div className="font-semibold">{row.value}</div>
                  </div>
                  <button
                    onClick={() => copyText(`comp-${row.label}`, row.value)}
                    className="rounded-lg p-1.5 hover:bg-black/5"
                    title="Copy"
                  >
                    {copiedKey === `comp-${row.label}` ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'portals' && (
        <div className="crm-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-[15.5px] font-bold">
              <Globe size={17} className="text-[#dc1e2a]" /> Government Portals Vault
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newPortalUser.trim()) return;
                onAddPortal(client.id, newPlatform, newPortalUser.trim());
                setNewPortalUser('');
              }}
              className="flex flex-wrap items-center gap-2"
            >
              <select
                value={newPlatform}
                onChange={(e) => setNewPlatform(e.target.value as Client['portals'][number]['platform'])}
                className="rounded-xl border px-3 py-1.5 text-xs font-semibold outline-none"
                style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
              >
                {(['MISA', 'Qiwa', 'Muqeem', 'Mudad', 'ZATCA', 'Chamber', 'CR', 'Absher'] as const).map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <input
                value={newPortalUser}
                onChange={(e) => setNewPortalUser(e.target.value)}
                placeholder="Portal username / ID"
                className="rounded-xl border px-3 py-1.5 text-xs outline-none"
                style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
              />
              <button type="submit" className="brand-cta inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs">
                <Plus size={14} /> Add Portal
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {client.portals.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border p-4"
                style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#1b2566] px-2 py-0.5 text-xs font-bold text-white">
                    {p.platform}
                  </span>
                  {p.expiry && (
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      Exp: {p.expiry}
                    </span>
                  )}
                </div>
                <div className="mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>Username</div>
                <div className="flex items-center justify-between font-mono text-sm font-bold">
                  <span>{p.username}</span>
                  <button onClick={() => copyText(p.id, p.username)} className="p-1 hover:opacity-75">
                    {copiedKey === p.id ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'members' && (
        <div className="crm-card rounded-2xl p-5">
          <h3 className="mb-3 flex items-center gap-2 text-[15.5px] font-bold">
            <ShieldCheck size={17} className="text-[#1b2566] dark:text-blue-300" /> Partners & Authorized Signatories
          </h3>
          <div className="space-y-2.5">
            {client.members.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between rounded-xl border px-4 py-3 text-[13.5px]"
                style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
              >
                <div>
                  <div className="font-bold">{m.name}</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {m.role} · ID {m.idNumber}
                  </div>
                </div>
                <span className="rounded-full bg-[#1b2566]/10 px-3 py-1 text-xs font-bold text-[#1b2566] dark:bg-blue-500/20 dark:text-blue-300">
                  {m.sharePercent}% Share
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'invoices' && (
        <div className="crm-card rounded-2xl p-5">
          <h3 className="mb-3 flex items-center gap-2 text-[15.5px] font-bold">
            <Receipt size={17} className="text-[#dc1e2a]" /> Client Invoices
          </h3>
          {clientInvoices.length === 0 ? (
            <p className="py-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>No invoices for this client.</p>
          ) : (
            <div className="space-y-2.5">
              {clientInvoices.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm"
                  style={{ borderColor: 'var(--border-warm)', backgroundColor: 'var(--bg-card-subtle)' }}
                >
                  <div>
                    <div className="font-bold">{inv.invoiceNo}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Due {inv.dueDate}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-[#dc1e2a]">{inv.total.toLocaleString()} SAR</span>
                    <span className="rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs font-bold text-red-600">{inv.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {(activeTab === 'files' || activeTab === 'tasks' || activeTab === 'saudization' || activeTab === 'documents') && (
        <div className="crm-card rounded-2xl p-8 text-center">
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1b2566]/10 text-[#1b2566] dark:bg-blue-500/20 dark:text-blue-300">
            {activeTab === 'files' ? <FolderOpen size={20} /> : <FileText size={20} />}
          </div>
          <div className="font-bold capitalize">{activeTab} Vault for {client.companyName}</div>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            {activeTab === 'tasks' && clientTasks.length > 0
              ? `${clientTasks.length} active task(s) linked to this client.`
              : 'No records uploaded yet in this section.'}
          </p>
        </div>
      )}
    </div>
  );
};
