import React from 'react';
import { BranchName, ScreenId, StaffSession } from '../types';
import { BRANCH_REPORT_PROFILES } from '../data/ownerReportData';

export type OwnerSectionKey = 'performance' | 'orders' | 'inventory';

interface OwnerPageHeaderProps {
  session: StaffSession;
  branchScope: 'all' | BranchName;
  activeSection: OwnerSectionKey;
  onChangeBranchScope: (scope: 'all' | BranchName) => void;
  onChangeSection: (section: OwnerSectionKey) => void;
  onNavigate: (screen: ScreenId) => void;
  rightAction?: React.ReactNode;
}

const BRANCH_TABS: Array<{ key: 'all' | BranchName; label: string }> = [
  { key: 'all', label: 'Semua Cabang (3)' },
  { key: 'Malang', label: 'Cabang Malang' },
  { key: 'Batu', label: 'Cabang Batu' },
  { key: 'Surabaya', label: 'Cabang Surabaya' },
];

const SECTION_TABS: Array<{
  key: OwnerSectionKey;
  label: string;
  icon: string;
}> = [
  { key: 'performance', label: 'Kinerja & Margin', icon: 'monitoring' },
  { key: 'orders', label: 'Pesanan', icon: 'receipt_long' },
  { key: 'inventory', label: 'Stok Bahan', icon: 'inventory_2' },
];

export const OwnerPageHeader: React.FC<OwnerPageHeaderProps> = ({
  session,
  branchScope,
  activeSection,
  onChangeBranchScope,
  onChangeSection,
  onNavigate,
  rightAction,
}) => {
  const isSingleBranch = branchScope !== 'all';
  const branchProfile = isSingleBranch
    ? BRANCH_REPORT_PROFILES[branchScope]
    : null;

  const title = isSingleBranch
    ? `Halaman Khusus Cabang ${branchScope}`
    : 'Dasbor Eksekutif Owner';

  const subtitle = branchProfile
    ? `${branchProfile.address} · ${branchProfile.managerLabel}`
    : `${session.name} · Monitoring Cabang Malang, Batu & Surabaya`;

  return (
    <>
      {/* Top Sticky Header */}
      <header className="sticky top-0 w-full z-40 bg-[#fdf9f3]/95 backdrop-blur-xl border-b border-[#e6e2dc] shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <button
              type="button"
              aria-label="Kembali ke Menu Utama"
              onClick={() => onNavigate('main-menu')}
              className="w-10 h-10 rounded-full bg-[#ebe8e2] hover:bg-[#e6e2dc] text-[#2b1e16] flex items-center justify-center shrink-0 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_back
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="material-symbols-outlined text-[#a23e18] text-[18px] shrink-0">
                  {isSingleBranch ? 'storefront' : 'monitoring'}
                </span>
                <span className="font-display text-sm sm:text-lg font-bold text-[#110703] truncate">
                  {title}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#4e4540] truncate">
                {subtitle}
              </p>
            </div>
          </div>

          {rightAction ? (
            rightAction
          ) : (
            <span className="h-9 px-3 sm:px-3.5 rounded-full bg-[#f1ede7] border border-[#e6e2dc] text-[#2b1e16] font-display text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <span className="material-symbols-outlined text-[15px] text-[#a23e18]">
                verified_user
              </span>
              <span className="hidden sm:inline">Mode Owner</span>
              <span className="sm:hidden">Bos</span>
            </span>
          )}
        </div>
      </header>

      {/* Consistent Branch Scope + Owner Section Bar */}
      <div className="w-full max-w-5xl mx-auto px-4 pt-4">
        <section
          aria-label="Navigasi Cabang dan Halaman Owner"
          className="flex flex-col md:flex-row md:items-center justify-between gap-3 min-w-0"
        >
          {/* Branch Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-full">
            {BRANCH_TABS.map((tab) => {
              const active = branchScope === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => onChangeBranchScope(tab.key)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full font-display text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#a23e18] text-white shadow-sm'
                      : 'bg-white text-[#4e4540] border border-[#e6e2dc] hover:bg-[#f7f3ed]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Section Tabs */}
          <div className="inline-flex p-1 rounded-full bg-[#ebe8e2] self-start md:self-auto overflow-x-auto no-scrollbar max-w-full">
            {SECTION_TABS.map((sec) => {
              const active = activeSection === sec.key;
              return (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => onChangeSection(sec.key)}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-full font-display text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 sm:gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2b1e16] text-white shadow-sm'
                      : 'text-[#4e4540] hover:text-[#110703]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[15px]"
                  >
                    {sec.icon}
                  </span>
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
};
