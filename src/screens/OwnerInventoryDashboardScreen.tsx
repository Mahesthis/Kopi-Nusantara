import React, { useEffect, useMemo, useState } from 'react';
import {
  BranchName,
  ScreenId,
  StaffSession,
  StockItem,
  StorageLocation,
} from '../types';
import { formatIDR } from '../data/initialData';
import { buildAllBranchInventory } from '../data/ownerBranchDashboards';
import {
  OwnerPageHeader,
  OwnerSectionKey,
} from '../components/OwnerPageHeader';

interface OwnerInventoryDashboardScreenProps {
  session: StaffSession;
  branchScope: 'all' | BranchName;
  stockItems: StockItem[];
  onChangeBranchScope: (scope: 'all' | BranchName) => void;
  onChangeSection: (section: OwnerSectionKey) => void;
  onSwitchBranchAndGo: (branch: BranchName, target: ScreenId) => void;
  onSwitchBranchAndEditStock: (branch: BranchName, stockId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

type StorageFilter = 'all' | StorageLocation;

export const OwnerInventoryDashboardScreen: React.FC<
  OwnerInventoryDashboardScreenProps
> = ({
  session,
  branchScope,
  stockItems,
  onChangeBranchScope,
  onChangeSection,
  onSwitchBranchAndGo,
  onSwitchBranchAndEditStock,
  onNavigate,
}) => {
  const [storageFilter, setStorageFilter] = useState<StorageFilter>('all');

  useEffect(() => {
    setStorageFilter('all');
  }, [branchScope]);

  const branchInventoryList = useMemo(
    () => buildAllBranchInventory(session.activeBranch, stockItems),
    [session.activeBranch, stockItems]
  );

  const consolidated = useMemo(() => {
    const totalItems = branchInventoryList.reduce(
      (s, b) => s + b.totalItems,
      0
    );
    const totalExpiring = branchInventoryList.reduce(
      (s, b) => s + b.expiringCount,
      0
    );
    const totalOk = branchInventoryList.reduce((s, b) => s + b.okCount, 0);
    const totalValue = branchInventoryList.reduce(
      (s, b) => s + b.estimatedValueIDR,
      0
    );
    const avgReadiness = Math.round(
      branchInventoryList.reduce((s, b) => s + b.readinessPct, 0) /
        branchInventoryList.length
    );
    return {
      totalItems,
      totalExpiring,
      totalOk,
      totalValue,
      avgReadiness,
    };
  }, [branchInventoryList]);

  const focusedBranch = useMemo(() => {
    if (branchScope === 'all') return null;
    return (
      branchInventoryList.find((b) => b.branch === branchScope) ||
      branchInventoryList[0]
    );
  }, [branchScope, branchInventoryList]);

  const visibleItems = useMemo(() => {
    if (!focusedBranch) return [];
    if (storageFilter === 'all') return focusedBranch.items;
    return focusedBranch.items.filter((i) => i.storage === storageFilter);
  }, [focusedBranch, storageFilter]);

  const statusToneStyle = (tone: StockItem['statusTone']) => {
    if (tone === 'warning') {
      return 'bg-[#ffdbcf] text-[#822801]';
    }
    if (tone === 'daily') {
      return 'bg-[#fef3c7] text-[#92400e]';
    }
    return 'bg-[#a3f69c]/50 text-[#005312]';
  };

  return (
    <div className="min-h-screen w-full bg-[#fdf9f3] text-[#1c1c18] flex flex-col overflow-x-hidden">
      <OwnerPageHeader
        session={session}
        branchScope={branchScope}
        activeSection="inventory"
        onChangeBranchScope={onChangeBranchScope}
        onChangeSection={onChangeSection}
        onNavigate={onNavigate}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-5 pb-16 space-y-5">

        {/* Hero Summary */}
        <section className="rounded-3xl bg-[#2b1e16] text-[#fdf9f3] p-5 sm:p-6 shadow-md">
          <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
            <div className="min-w-0">
              <span className="text-[11px] font-display font-bold uppercase tracking-wider text-[#fe8357]">
                {focusedBranch
                  ? `Inventaris Cabang ${focusedBranch.branch} · ${focusedBranch.address}`
                  : 'Konsolidasi Stok Bahan Baku 3 Cabang'}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1 tabular-nums">
                {focusedBranch
                  ? focusedBranch.totalItems
                  : consolidated.totalItems}{' '}
                Item Bahan Baku
              </h1>
              <p className="text-xs text-[#d9c2b5] mt-0.5 tabular-nums">
                Estimasi Nilai Stok:{' '}
                {formatIDR(
                  focusedBranch
                    ? focusedBranch.estimatedValueIDR
                    : consolidated.totalValue
                )}
              </p>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#a3f69c] text-[#002204] flex items-center justify-center font-display font-bold text-sm tabular-nums">
                {focusedBranch
                  ? focusedBranch.readinessPct
                  : consolidated.avgReadiness}
                %
              </div>
              <div>
                <div className="text-[11px] text-[#d9c2b5]">
                  Kesiapan Stok Bahan
                </div>
                <div className="text-xs font-display font-bold text-white">
                  {focusedBranch
                    ? `Cabang ${focusedBranch.branch}`
                    : 'Rata-rata 3 Cabang'}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/10">
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Perlu Cek / Restock
              </span>
              <span className="font-display text-xl font-bold text-[#fe8357] tabular-nums">
                {focusedBranch
                  ? focusedBranch.expiringCount
                  : consolidated.totalExpiring}{' '}
                item
              </span>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Stok Kondisi Aman
              </span>
              <span className="font-display text-xl font-bold text-[#a3f69c] tabular-nums">
                {focusedBranch ? focusedBranch.okCount : consolidated.totalOk}{' '}
                item
              </span>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Kesiapan Operasional
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {focusedBranch
                  ? focusedBranch.readinessPct
                  : consolidated.avgReadiness}
                %
              </span>
            </div>
            <div className="rounded-2xl bg-white/5 p-3">
              <span className="text-[11px] text-[#d9c2b5] block">
                Total Cabang Terpantau
              </span>
              <span className="font-display text-xl font-bold text-white tabular-nums">
                {focusedBranch ? '1 Cabang' : '3 Cabang'}
              </span>
            </div>
          </div>
        </section>

        {/* VIEW A: ALL 3 BRANCHES INVENTORY DASHBOARD */}
        {branchScope === 'all' ? (
          <section className="space-y-3">
            <div className="flex items-center justify-between px-1 flex-wrap gap-2">
              <h2 className="font-display text-lg font-bold text-[#110703] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#a23e18]">
                  warehouse
                </span>
                <span>Dasbor Bahan Baku Per Cabang</span>
              </h2>
              <span className="text-xs font-semibold text-[#7a6f68]">
                Pilih cabang untuk detail seluruh stok bahan
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {branchInventoryList.map((b) => (
                <article
                  key={b.branch}
                  className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm flex flex-col justify-between gap-4 min-w-0"
                >
                  <div className="flex items-start justify-between gap-2 min-h-[54px]">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display text-lg font-bold text-[#110703]">
                          Cabang {b.branch}
                        </h3>
                        {b.isActiveBranch && (
                          <span className="px-2 py-0.5 rounded-full bg-[#ffdbcf] text-[#822801] text-[10px] font-bold">
                            Aktif
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#4e4540] mt-0.5 leading-snug">
                        {b.address}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full font-display text-xs font-bold tabular-nums shrink-0 ${
                        b.readinessPct >= 90
                          ? 'bg-[#a3f69c]/40 text-[#005312]'
                          : 'bg-[#ffdbcf] text-[#822801]'
                      }`}
                    >
                      {b.readinessPct}% Siap
                    </span>
                  </div>

                  {/* Storage & Alert Stats */}
                  <div className="p-3.5 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-display font-bold text-[#2b1e16]">
                        {b.totalItems} Bahan Tercatat
                      </span>
                      <span className="font-bold text-[#a23e18] tabular-nums">
                        {b.expiringCount} perlu cek
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#e6e2dc] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          b.readinessPct >= 90 ? 'bg-[#005312]' : 'bg-[#a23e18]'
                        }`}
                        style={{ width: `${b.readinessPct}%` }}
                      />
                    </div>
                    <div className="flex items-center flex-wrap gap-1.5 text-[10px] font-bold text-[#4e4540]">
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc]">
                        Kulkas ({b.storageCounts.kulkas})
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc]">
                        Dry ({b.storageCounts.dryStorage})
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc]">
                        Freezer ({b.storageCounts.freezer})
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#e6e2dc]">
                        Bar ({b.storageCounts.mejaBar})
                      </span>
                    </div>
                  </div>

                  {/* Key Ingredient List Preview */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-display font-bold text-[#7a6f68] uppercase tracking-wider block">
                      Status Bahan Utama ({b.branch})
                    </span>
                    <div className="space-y-1.5">
                      {b.items.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="p-2.5 rounded-xl bg-[#f7f3ed] flex items-center justify-between gap-2 min-w-0"
                        >
                          <div className="min-w-0">
                            <div className="font-display text-xs font-bold text-[#110703] truncate">
                              {item.name}
                            </div>
                            <div className="text-[10px] text-[#4e4540] tabular-nums">
                              Sisa: {item.quantity.toLocaleString('id-ID')}{' '}
                              {item.unit} • {item.expiryDays} {item.expiryUnit}
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${statusToneStyle(
                              item.statusTone
                            )}`}
                          >
                            {item.statusLabel}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onChangeBranchScope(b.branch)}
                      className="flex-1 h-10 rounded-full bg-[#2b1e16] hover:bg-[#110703] text-white font-display text-xs font-bold transition-all"
                    >
                      Lihat Bahan Cabang
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSwitchBranchAndGo(b.branch, 'owner-branch')
                      }
                      className="h-10 px-3.5 rounded-full bg-[#f1ede7] hover:bg-[#e6e2dc] text-[#2b1e16] font-display text-xs font-bold transition-all"
                    >
                      Kinerja Cabang
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
          /* VIEW B: SINGLE BRANCH INVENTORY DETAIL */
          focusedBranch && (
            <>
              {/* Branch Stock Note & Quick Terminal Action */}
              <section className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ffdbcf] text-[#822801] text-[11px] font-bold">
                      Catatan Logistik Cabang {focusedBranch.branch}
                    </span>
                    <span className="text-xs font-bold text-[#005312] tabular-nums">
                      Nilai Stok: {formatIDR(focusedBranch.estimatedValueIDR)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4e4540] leading-relaxed">
                    {focusedBranch.restockNote}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onChangeSection('orders')}
                    className="h-10 px-4 rounded-full bg-[#f1ede7] hover:bg-[#e6e2dc] text-[#2b1e16] font-display text-xs font-bold transition-all"
                  >
                    Pesanan {focusedBranch.branch}
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeSection('performance')}
                    className="h-10 px-4 rounded-full bg-[#a23e18] hover:bg-[#873212] text-white font-display text-xs font-bold transition-all"
                  >
                    Kinerja &amp; Margin {focusedBranch.branch}
                  </button>
                </div>
              </section>

              {/* Storage Filter & Item Grid */}
              <section className="bg-white rounded-3xl p-5 border border-[#e6e2dc] shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-[#ebe8e2]">
                  <h2 className="font-display text-base font-bold text-[#110703]">
                    Daftar Lengkap Bahan Baku · Cabang {focusedBranch.branch}
                  </h2>

                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full">
                    {(
                      [
                        {
                          key: 'all',
                          label: `Semua (${focusedBranch.items.length})`,
                        },
                        {
                          key: 'kulkas',
                          label: `Kulkas (${focusedBranch.storageCounts.kulkas})`,
                        },
                        {
                          key: 'dry-storage',
                          label: `Dry Storage (${focusedBranch.storageCounts.dryStorage})`,
                        },
                        {
                          key: 'freezer',
                          label: `Freezer (${focusedBranch.storageCounts.freezer})`,
                        },
                        {
                          key: 'meja-bar',
                          label: `Meja Bar (${focusedBranch.storageCounts.mejaBar})`,
                        },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setStorageFilter(f.key)}
                        className={`px-3 py-1.5 rounded-full text-xs font-display font-bold whitespace-nowrap transition-all ${
                          storageFilter === f.key
                            ? 'bg-[#2b1e16] text-white'
                            : 'bg-[#f7f3ed] text-[#4e4540] hover:bg-[#ebe8e2]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {visibleItems.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#7a6f68]">
                    Tidak ada bahan di lokasi penyimpanan ini untuk Cabang{' '}
                    {focusedBranch.branch}.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {visibleItems.map((item) => (
                      <article
                        key={item.id}
                        className="p-4 rounded-2xl bg-[#fdf9f3] border border-[#ebe8e2] space-y-2.5 min-w-0"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#7a6f68]">
                              {item.code} · {item.category}
                            </span>
                            <h3 className="font-display text-sm font-bold text-[#110703]">
                              {item.name}
                            </h3>
                            <p className="text-[11px] text-[#4e4540]">
                              {item.storageLabel} · {item.storageDetail}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${statusToneStyle(
                              item.statusTone
                            )}`}
                          >
                            {item.statusLabel}
                          </span>
                        </div>

                        <div className="flex items-center justify-between bg-white rounded-xl px-3 py-2 border border-[#ebe8e2] text-xs tabular-nums">
                          <span>
                            Stok Tersedia:{' '}
                            <strong className="text-[#110703]">
                              {item.quantity.toLocaleString('id-ID')}{' '}
                              {item.unit}
                            </strong>
                          </span>
                          <span className="text-[#a23e18] font-bold">
                            Sisa {item.expiryDays} {item.expiryUnit}
                          </span>
                        </div>

                        <p className="text-xs text-[#4e4540] leading-relaxed">
                          {item.notes}
                        </p>

                        <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[#7a6f68]">
                          <span className="truncate">{item.lastAudit}</span>
                          <button
                            type="button"
                            onClick={() =>
                              onSwitchBranchAndEditStock(
                                focusedBranch.branch,
                                item.id
                              )
                            }
                            className="px-3 py-1 rounded-full bg-[#2b1e16] hover:bg-[#110703] text-white font-display font-bold text-[11px] shrink-0"
                          >
                            Edit Stok
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </>
          )
        )}
      </main>
    </div>
  );
};
