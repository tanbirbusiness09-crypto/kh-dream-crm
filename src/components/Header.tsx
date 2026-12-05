import React from 'react';
import { LogOut, Menu, Moon, Search, Shield, Sun } from 'lucide-react';
import { Language, PageId } from '../types/crm';
import { translations } from '../data/translations';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenSearch: () => void;
  onNavigate: (page: PageId) => void;
  onOpenMobile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  darkMode,
  onToggleDark,
  onOpenSearch,
  onNavigate,
  onOpenMobile,
}) => {
  const t = translations[lang];

  return (
    <header
      className="sticky top-0 z-30 flex h-[66px] items-center justify-between border-b px-4 backdrop-blur-md lg:px-7"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderColor: 'var(--border-warm)',
      }}
    >
      {/* Left context */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobile}
          className="rounded-lg border p-2 hover:opacity-80 lg:hidden"
          style={{ borderColor: 'var(--border-warm)' }}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        <div className="flex items-center gap-2.5 text-[14px]">
          <span className="font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {t.clientDocuments}
          </span>
          <span className="hidden text-xs opacity-40 sm:inline">|</span>
          <span className="hidden text-[13px] font-medium sm:inline" style={{ color: 'var(--text-muted)' }}>
            {t.topContext}
          </span>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 rounded-xl border px-3 py-1.5 text-[13px] transition-colors hover:border-[#1b2566]/50"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-warm)',
            color: 'var(--text-muted)',
          }}
        >
          <Search size={14} className="text-[#dc1e2a]" />
          <span className="hidden md:inline">{t.quickSearch}</span>
          <kbd
            className="hidden rounded border px-1.5 py-0.5 text-[10px] font-semibold md:inline"
            style={{ borderColor: 'var(--border-warm)' }}
          >
            Ctrl K
          </kbd>
        </button>

        <button
          onClick={onToggleDark}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="flex h-9 w-9 items-center justify-center rounded-xl border transition-colors hover:border-[#1b2566]/50"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-warm)',
            color: 'var(--text-primary)',
          }}
        >
          {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} />}
        </button>

        <div
          className="flex items-center rounded-xl border p-0.5 text-[12px] font-semibold"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-warm)',
          }}
        >
          <button
            onClick={() => onToggleLang('ar')}
            className={`rounded-lg px-2.5 py-1 transition-colors ${
              lang === 'ar' ? 'bg-[#dc1e2a] text-white' : 'hover:opacity-80'
            }`}
          >
            العربية
          </button>
          <button
            onClick={() => onToggleLang('en')}
            className={`rounded-lg px-2.5 py-1 transition-colors ${
              lang === 'en' ? 'bg-[#dc1e2a] text-white' : 'hover:opacity-80'
            }`}
          >
            English
          </button>
        </div>

        <div
          className="hidden items-center gap-2 rounded-xl border px-3 py-1.5 text-[12.5px] xl:flex"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-warm)',
          }}
        >
          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
            KH Rahul
          </span>
          <span className="rounded-md bg-[#1b2566] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
            ADMIN
          </span>
        </div>

        <button
          onClick={() => onNavigate('staff-security')}
          className="hidden items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12.5px] font-semibold transition-colors hover:border-[#1b2566]/50 sm:flex"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-warm)',
            color: 'var(--text-primary)',
          }}
        >
          <Shield size={14} className="text-[#dc1e2a]" />
          <span>{t.security}</span>
        </button>

        <button
          onClick={() => alert('Workspace session locked safely.')}
          className="hidden items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12.5px] font-semibold transition-colors hover:border-[#dc1e2a]/60 hover:text-[#dc1e2a] sm:flex"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-warm)',
            color: 'var(--text-primary)',
          }}
        >
          <LogOut size={14} />
          <span>{t.logout}</span>
        </button>
      </div>
    </header>
  );
};
