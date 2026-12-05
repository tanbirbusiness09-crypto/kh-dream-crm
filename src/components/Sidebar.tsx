import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  FileSignature,
  FileSpreadsheet,
  FolderOpen,
  LayoutDashboard,
  Receipt,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Language, PageId } from '../types/crm';
import { translations } from '../data/translations';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  clientCount: number;
  overdueCount: number;
  lang: Language;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onNavigate,
  clientCount,
  overdueCount,
  lang,
  mobileOpen,
  onCloseMobile,
}) => {
  const [invoicesOpen, setInvoicesOpen] = useState(
    activePage === 'invoices' || activePage === 'manage-services'
  );
  const t = translations[lang];

  const navItems: {
    id: PageId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    hasChildren?: boolean;
  }[] = [
    { id: 'dashboard', label: t.dashboard, icon: <LayoutDashboard size={17} /> },
    { id: 'client-dossier', label: t.clientDossier, icon: <FolderOpen size={17} /> },
    { id: 'client-list', label: t.clientList, icon: <Users size={17} />, badge: clientCount },
    { id: 'client-tasks', label: t.clientTasks, icon: <CheckSquare size={17} /> },
    { id: 'agreements', label: t.agreements, icon: <FileSignature size={17} /> },
    { id: 'quotations', label: t.quotations, icon: <FileSpreadsheet size={17} /> },
    { id: 'invoices', label: t.invoices, icon: <Receipt size={17} />, hasChildren: true },
    { id: 'saudization', label: t.saudization, icon: <Building2 size={17} /> },
    { id: 'khedma', label: t.khedmaServices, icon: <Briefcase size={17} /> },
    { id: 'staff-security', label: t.staffSecurity, icon: <ShieldCheck size={17} /> },
  ];

  const handleSelect = (id: PageId) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`sidebar-surface brand-pattern fixed inset-y-0 start-0 z-50 flex w-[248px] flex-col justify-between text-slate-100 transition-transform duration-200 lg:static lg:translate-x-0 rtl:lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'
        }`}
      >
        <div className="flex flex-col overflow-y-auto px-3.5 pt-4 pb-3">
          {/* Brand Header with Real KH Dream Logo */}
          <div className="mb-5 flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-md ring-2 ring-white/20">
                <img
                  src="/kh-logo.jpg"
                  alt="KH Dream Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="text-[15.5px] font-extrabold tracking-tight text-white">
                  {t.brandName}
                </div>
                <div className="text-[10px] font-bold tracking-[0.12em] text-rose-300">
                  {t.workspaceSubtitle}
                </div>
              </div>
            </div>
            <button
              onClick={onCloseMobile}
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 lg:hidden"
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
          </div>

          {/* Section Label */}
          <div className="mb-2.5 flex items-center gap-2 px-2 text-[10px] font-bold tracking-[0.14em] text-slate-300/75 uppercase">
            <span className="h-px flex-1 bg-white/15" />
            <span>{t.sectionLabel}</span>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          {/* Navigation List */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                activePage === item.id ||
                (item.id === 'invoices' && activePage === 'manage-services');

              if (item.hasChildren) {
                return (
                  <div key={item.id} className="flex flex-col gap-1">
                    <button
                      onClick={() => setInvoicesOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between rounded-[11px] px-3 py-2.5 text-[13.5px] font-semibold transition-all duration-150 ${
                        isActive
                          ? 'border border-[#dc1e2a]/50 bg-gradient-to-r from-[#dc1e2a]/30 to-[#dc1e2a]/10 text-white shadow-sm'
                          : 'border border-transparent text-slate-200/85 hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className={isActive ? 'text-rose-300' : 'text-slate-300/80'}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        {overdueCount > 0 && (
                          <span className="rounded-full bg-[#dc1e2a] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {overdueCount}
                          </span>
                        )}
                        {invoicesOpen ? (
                          <ChevronDown size={15} className="text-rose-300" />
                        ) : (
                          <ChevronRight size={15} className="text-slate-400 rtl:rotate-180" />
                        )}
                      </span>
                    </button>

                    {invoicesOpen && (
                      <div className="ms-5 flex flex-col gap-1 border-s border-white/20 ps-2.5">
                        <button
                          onClick={() => handleSelect('invoices')}
                          className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-start text-[12.5px] font-medium transition-colors ${
                            activePage === 'invoices'
                              ? 'bg-white/15 text-white'
                              : 'text-slate-300 hover:bg-white/8 hover:text-white'
                          }`}
                        >
                          <span>{t.invoiceList}</span>
                        </button>
                        <button
                          onClick={() => handleSelect('manage-services')}
                          className={`rounded-lg px-2.5 py-1.5 text-start text-[12.5px] font-medium transition-colors ${
                            activePage === 'manage-services'
                              ? 'bg-white/15 text-white'
                              : 'text-slate-300 hover:bg-white/8 hover:text-white'
                          }`}
                        >
                          {t.manageServices}
                        </button>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`flex w-full items-center justify-between rounded-[11px] px-3 py-2.5 text-[13.5px] font-semibold transition-all duration-150 ${
                    isActive
                      ? 'border border-[#dc1e2a]/50 bg-gradient-to-r from-[#dc1e2a]/30 to-[#dc1e2a]/10 text-white shadow-sm'
                      : 'border border-transparent text-slate-200/85 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={isActive ? 'text-rose-300' : 'text-slate-300/80'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-bold text-white ring-1 ring-white/20">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-white/12 px-4 py-3.5">
          <div className="flex items-center gap-2 text-[12.5px] font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>{t.riyadhOffice}</span>
          </div>
          <div className="mt-0.5 ps-4 text-[10px] font-semibold tracking-[0.14em] text-rose-300/90 uppercase">
            {t.clientDocuments}
          </div>
        </div>
      </aside>
    </>
  );
};
